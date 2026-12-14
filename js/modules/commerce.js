// 购物车 / 结账 / 账户（询价制：订单记录，不收款）
import { $, $$, on, delegate, esc, clamp, money } from '../core/dom.js';
import { getCart, updateCart, clearCart, getUser, setUser, clearUser, getOrders, addOrder, cartCount } from '../core/store.js';
import { findProduct, name, type, category, img, materials } from '../data/catalog.js';
import { toast } from './toast.js';
import { page } from './page-shell.js';
import { t } from '../core/i18n.js';

function cartRows(c) {
  return Object.keys(c).map(key => {
    const [cat, slug] = key.split(':');
    const p = findProduct(cat, slug);
    if (!p) return '';
    const q = c[key];
    return `<div class="pv-cart-row" data-key="${key}">
      <a class="pv-cart-img" href="#/product/${cat}/${slug}"><img src="${img(p)}" alt=""></a>
      <div class="pv-cart-detail"><a href="#/product/${cat}/${slug}"><strong>${esc(name(p))}</strong><span>${esc(type(p))} · ${esc(category(p))}</span></a>
        <p class="pv-cart-spec">${esc(materials(p))}</p></div>
      <div class="pv-qty"><button data-step="-1" aria-label="${t('Decrease')}">−</button><input type="number" value="${q}" min="1" max="99" aria-label="${t('qty')}"><button data-step="1" aria-label="${t('Increase')}">+</button></div>
      <div class="pv-cart-price">${money((p.price || 9999) * q)}</div>
      <button class="pv-cart-remove" aria-label="${t('Remove')}">×</button>
    </div>`;
  }).join('');
}

export function renderCart() {
  const c = getCart(), n = Object.keys(c).length;
  const total = Object.keys(c).reduce((sum, k) => {
    const [cat, slug] = k.split(':'); const p = findProduct(cat, slug);
    return sum + (p?.price || 9999) * c[k];
  }, 0);
  const body = page(`<div class="pv-page cart-page">
    <header class="pv-head"><p class="pv-eyebrow">${t('Your selection')}</p><h1>${t('Shopping cart')}</h1></header>
    <div id="pvCartRows">${n ? cartRows(c) : `<p class="pv-empty">${t('cartEmpty')}. <a href="#/collections">${t('Browse the collection')}</a></p>`}</div>
    ${n ? `<div class="pv-cart-foot">
      <p class="pv-cart-total">${t('subtotal')} <strong>${money(total)}</strong></p>
      <p class="pv-cart-note">${t('Prices are placeholders. Final quotation follows customization and shipping.')}</p>
      <div class="pv-cart-actions"><a href="#/collections" class="pv-btn pv-btn-ghost">${t('Continue shopping')}</a><a href="#/checkout" class="pv-btn pv-btn-primary">${t('checkout')}</a></div>
    </div>` : ''}
  </div>`);
  const refresh = (key, value, refocus) => {
    updateCart(key, value);
    renderCart();
    if (refocus) {
      const next = $(`.pv-cart-row[data-key="${key}"] .pv-qty input`);
      if (next) { next.focus(); try { next.setSelectionRange(next.value.length, next.value.length); } catch (_) {} }
    }
  };
  $$('.pv-cart-row', body).forEach(row => {
    $$('.pv-qty button', row).forEach(btn => on(btn, 'click', () => {
      const inp = $('.pv-qty input', row);
      refresh(row.dataset.key, clamp((Number(inp.value) || 1) + Number(btn.dataset.step), 0, 99), true);
    }));
    $('.pv-qty input', row).addEventListener('change', e => refresh(row.dataset.key, e.target.value, true));
    $('.pv-cart-remove', row).addEventListener('click', () => { updateCart(row.dataset.key, 0); renderCart(); toast(t('Removed from cart')); });
  });
}

export function renderCheckout() {
  const c = getCart(), n = Object.keys(c).length;
  if (!n) { page(`<div class="pv-page"><h1>${t('Checkout')}</h1><p class="pv-empty">${t('cartEmpty')}. <a href="#/collections">${t('Browse the collection')}</a></p></div>`); return; }
  const u = getUser();
  const total = Object.keys(c).reduce((s, k) => { const [cat, slug] = k.split(':'); return s + (findProduct(cat, slug)?.price || 9999) * c[k]; }, 0);
  const body = page(`<div class="pv-page checkout-page">
    <header class="pv-head"><p class="pv-eyebrow">${t('Almost there')}</p><h1>${t('Request a quotation')}</h1>
      <p class="pv-lede">${t('This is an inquiry, not a payment. Our team will contact you with a tailored quote.')}</p></header>
    <form id="coForm" class="pv-form">
      <div class="pv-form-grid">
        <fieldset><legend>${t('Contact')}</legend>
          <label>${t('Full name')}<input name="name" value="${esc(u?.name || '')}" required></label>
          <label>${t('Email')}<input name="email" type="email" value="${esc(u?.email || '')}" required></label>
          <label>${t('Phone / WhatsApp')}<input name="phone" type="tel"></label>
        </fieldset>
        <fieldset><legend>${t('Project')}</legend>
          <label>${t('City / Country')}<input name="city"></label>
          <label>${t('Timeline')}<select name="timeline"><option>${t('Flexible')}</option><option>${t('Within 3 months')}</option><option>${t('ASAP')}</option></select></label>
          <label>${t('Notes')}<textarea name="notes" rows="3"></textarea></label>
        </fieldset>
      </div>
      <div class="co-summary"><p>${n} ${t('pieces · Indicative total')} ${money(total)}</p><p class="pv-cart-note">${t('No payment is taken. Final quote includes customization and shipping.')}</p></div>
      <button class="pv-btn pv-btn-primary" type="submit">${t('Send inquiry')}</button>
      <p id="coMsg" class="pv-form-msg" aria-live="polite"></p>
    </form>
  </div>`);
  on($('#coForm', body), 'submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const order = { id: 'PZ-' + Date.now().toString().slice(-8), date: new Date().toISOString(), items: { ...c }, total, ...d, status: 'inquiry' };
    addOrder(order); clearCart();
    body.innerHTML = `<div class="pv-page order-done"><p class="pv-eyebrow">${t('Thank you')}</p><h1>${t('Inquiry received')}</h1>
      <p>${t('Your reference is')} <strong>${order.id}</strong>. ${t('We will be in touch shortly with a tailored quotation.')}</p>
      <div class="pv-cart-actions"><a href="#/account" class="pv-btn pv-btn-primary">${t('View my inquiries')}</a><a href="#/" class="pv-btn pv-btn-ghost">${t('Back to home')}</a></div></div>`;
    toast(t('Inquiry received') + ': ' + order.id);
  });
}

export function renderAccount() {
  const u = getUser();
  if (!u) {
    const body = page(`<div class="pv-page auth-page">
      <header class="pv-head"><p class="pv-eyebrow">${t('Your account')}</p><h1>${t('signIn')}</h1></header>
      <div class="pv-auth-tabs"><button class="on" data-tab="login">${t('signIn')}</button><button data-tab="register">${t('create')}</button></div>
      <form id="authPageForm" class="pv-form narrow">
        <label>${t('email')}<input name="email" type="email" required></label>
        <label class="pw-field" hidden>${t('password')}<input name="password" type="password" minlength="4" required></label>
        <div class="pw-strength" hidden><span></span><span></span><span></span></div>
        <p class="pw-rules" hidden>${t('8–20 characters · 1 uppercase · 1 special character')}</p>
        <button class="pv-btn pv-btn-primary" type="submit">${t('signIn')}</button>
        <p id="authPageMsg" class="pv-form-msg" aria-live="polite"></p>
      </form>
      <p class="pv-cart-note">${t('Your account and quotation history are stored in this browser.')}</p>
    </div>`);
    let mode = 'login';
    const pwField = $('.pw-field', body), strength = $('.pw-strength', body), rules = $('.pw-rules', body);
    const emailInput = $('input[name=email]', body), pwInput = $('input[name=password]', body);
    const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const updateStrength = () => {
      const v = pwInput.value;
      const ok = [v.length >= 8 && v.length <= 20, /[A-Z]/.test(v), /[@#!?._]/.test(v)];
      strength.hidden = rules.hidden = !(document.activeElement === pwInput || v);
      $$('span', strength).forEach((s, i) => s.classList.toggle('on', ok[i]));
      const score = ok.filter(Boolean).length;
      strength.dataset.score = score;
    };
    on(emailInput, 'input', () => { pwField.hidden = !validEmail(emailInput.value); });
    on(pwInput, 'input', updateStrength);
    on(pwInput, 'focus', updateStrength);

    $$('.pv-auth-tabs button', body).forEach(btn => on(btn, 'click', () => {
      mode = btn.dataset.tab;
      $$('.pv-auth-tabs button', body).forEach(x => x.classList.toggle('on', x === btn));
      pwField.hidden = mode !== 'register';
      $('button[type=submit]', $('#authPageForm', body)).textContent = mode === 'login' ? t('signIn') : t('create');
      if (mode === 'register') updateStrength();
    }));
    on($('#authPageForm', body), 'submit', e => {
      e.preventDefault();
      const email = emailInput.value.trim(), pw = pwInput.value;
      if (mode === 'register') {
        if (pw.length < 8 || pw.length > 20 || !/[A-Z]/.test(pw) || !/[@#!?._]/.test(pw)) {
          $('#authPageMsg', body).textContent = t('Password must be 8–20 characters with 1 uppercase and 1 special character.'); return;
        }
        setUser({ email, name: email.split('@')[0], password: pw });
        toast(t('Account created')); renderAccount();
      } else {
        const saved = getUser();
        if (!saved) { $('#authPageMsg', body).textContent = t('No local account found. Please create one.'); return; }
        if (saved.email !== email || saved.password !== pw) { $('#authPageMsg', body).textContent = t('Email or password does not match.'); return; }
        toast(t('Signed in as') + ' ' + saved.name); renderAccount();
      }
    });
  } else {
    const orders = getOrders();
    const body = page(`<div class="pv-page account-page">
      <header class="pv-head"><p class="pv-eyebrow">${esc(u.email)}</p><h1>${t('Hello,')} ${esc(u.name)}</h1></header>
      <section><h2>${t('My inquiries & orders')}</h2>
        ${orders.length ? orders.map(o => `<div class="pv-order"><div><strong>${o.id}</strong><span>${new Date(o.date).toLocaleDateString()}</span></div><div>${Object.keys(o.items).length} ${t('pieces')}</div><div>${money(o.total)}</div></div>`).join('') : `<p class="pv-empty">${t('No inquiries yet.')} <a href="#/collections">${t('Start browsing')}</a></p>`}
      </section>
      <button class="pv-btn pv-btn-ghost" id="pvLogout">${t('signOut')}</button>
    </div>`);
    on($('#pvLogout', body), 'click', () => { clearUser(); toast(t('Signed out')); renderAccount(); });
  }
}
