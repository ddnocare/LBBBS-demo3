// 表单：询盘弹窗（对齐原站 6 点）/ Web3Forms / 订阅 / 联系
import { $, $$, on, esc, trapFocus } from '../core/dom.js';
import { addMessage, addSub } from '../core/store.js';
import { toast } from './toast.js';
import { t, fmt, retranslate } from '../core/i18n.js';
import { CONFIG } from './assets.js';

const isLocal = () => /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validateInquiry(form) {
  const name = form.elements.namedItem('name')?.value.trim() || '';
  const email = form.elements.namedItem('email')?.value.trim() || '';
  const message = form.elements.namedItem('message')?.value.trim() || '';
  if (name.length < 2) return t('errName');
  if (!validEmail(email)) return t('errEmail');
  if (message.length < 10) return t('errMessage');
  return '';
}

async function submitForm(form, subject = 'YIFAN inquiry') {
  const data = new FormData(form);
  const payload = Object.fromEntries(data.entries());
  payload.subject = subject;
  data.append('subject', subject);
  const fromName = form.elements.namedItem('name')?.value.trim();
  if (fromName) data.append('from_name', fromName);
  data.append('botcheck', '');
  if (CONFIG.web3formsKey) data.append('access_key', CONFIG.web3formsKey);

  if (isLocal() || !CONFIG.web3formsKey) {
    addMessage({ ...payload, delivered: false, offline: true });
    return { ok: true, offline: true };
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    const result = await res.json().catch(() => ({}));
    if (!res.ok || result.success === false) throw new Error(result.message || `HTTP ${res.status}`);
    addMessage({ ...payload, delivered: true });
    return { ok: true, delivered: true };
  } catch (err) {
    const error = String(err?.message || err);
    addMessage({ ...payload, delivered: false, error });
    return { ok: false, error };
  }
}

export function initInquire() {
  let overlay = null, lastFocus = null, productName = '', closeTimer = null;
  const build = () => {
    overlay = document.createElement('div');
    overlay.className = 'inq-overlay';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `<div class="inq-dialog">
      <button class="inq-close" aria-label="${t('Close')}">×</button>
      <p class="pv-eyebrow">${t('Inquire')}</p><h2>${t("Let's talk about your space")}</h2>
      <p class="inq-lead">${t('We reply within one working day with a tailored quotation.')}</p>
      <div class="inq-quick">
        <a href="${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="#/contact">${t('Contact page')}</a>
      </div>
      <form class="inq-form pv-form">
        <input type="hidden" name="product">
        <label><span>${t('Name')}</span><input name="name" required></label>
        <label><span>${t('Email')}</span><input name="email" type="email" required></label>
        <label><span>${t('Message')}</span><textarea name="message" rows="5" required></textarea></label>
        <button class="pv-btn pv-btn-primary" type="submit">${t('Send inquiry')}</button>
        <p class="inq-msg pv-form-msg" aria-live="polite"></p>
      </form>
    </div>`;
    document.body.appendChild(overlay);
    retranslate(overlay);
    on($('.inq-close', overlay), 'click', close);
    on(overlay, 'click', e => { if (e.target === overlay) close(); });
    on($('.inq-form textarea', overlay), 'input', e => { e.target.dataset.dirty = '1'; });
    on($('.inq-form', overlay), 'submit', async e => {
      e.preventDefault();
      const error = validateInquiry(e.target);
      if (error) { $('.inq-msg', overlay).textContent = error; return; }
      const btn = $('button[type=submit]', e.target);       btn.disabled = true; btn.textContent = t('Sending…');
      const result = await submitForm(e.target);
      btn.disabled = false; btn.textContent = t('Send inquiry');
      if (!result.ok) { $('.inq-msg', overlay).textContent = t('sendFailed'); return; }
      $('.inq-msg', overlay).textContent = result.offline ? t('savedOffline') : t('sent');
      e.target.reset();
      delete e.target.elements.message.dataset.dirty;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => { closeTimer = null; close(); }, 2200);
    });
    on(document, 'keydown', e => {
      const visible = overlay && !overlay.hidden && overlay.classList.contains('show');
      if (!visible) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      trapFocus(overlay, e);
    });
  };
  const open = (p = '') => {
    if (!overlay) build();
    clearTimeout(closeTimer); closeTimer = null;
    productName = p;
    lastFocus = document.activeElement;
    const msg = $('.inq-form textarea', overlay);
    if (p && !msg.dataset.dirty) msg.value = fmt('Hello, I\'m interested in "{p}". Could you tell me more about customization and pricing?', { p });
    $('input[name=product]', overlay).value = p;
    overlay.hidden = false;
    document.body.classList.add('inq-open');
    void overlay.offsetWidth;
    overlay.classList.add('show');
    setTimeout(() => $('input[name=name]', overlay)?.focus(), 250);
  };
  const close = () => {
    if (!overlay || overlay.hidden) return;
    overlay.classList.remove('show'); document.body.classList.remove('inq-open');
    const el = overlay;
    setTimeout(() => { if (!el.classList.contains('show')) el.hidden = true; }, 350);
    lastFocus?.focus?.();
  };
  window.addEventListener('i18n:change', () => retranslate(overlay));
  window.addEventListener('pz:inquire', e => open(e.detail?.product || ''));
  delegateStatic('[data-inquire]', 'click', e => open(''));
}

function delegateStatic(sel, type, fn) {
  document.addEventListener(type, e => { const t = e.target.closest(sel); if (t) fn(e, t); });
}

export function initForms() {
  // 订阅
  const fs = $('#newsletterForm');
  if (fs) on(fs, 'submit', async e => {
    e.preventDefault();
    const email = fs.email.value.trim();
    if (!email) return;
    const btn = $('button[type=submit]', fs); btn.disabled = true;
    const result = await submitForm(fs, 'YIFAN newsletter');
    btn.disabled = false;
    if (!result.ok) { $('#newsletterMsg').textContent = t('sendFailed'); return; }
    addSub(email);
    $('#newsletterMsg').textContent = result.offline ? t('savedOffline') : t('subscribed');
    fs.reset();
  });

  // Contact 页表单由 content.js 渲染后调用此钩子
  window.addEventListener('pz:contact-form', e => {
    const form = e.detail.form;
    on(form, 'submit', async ev => {
      ev.preventDefault();
      const error = validateInquiry(form);
      const msg = $('#contactMsg');
      if (error) { msg.textContent = error; return; }
      const btn = $('button[type=submit]', form); btn.disabled = true;
      const result = await submitForm(form);
      btn.disabled = false;
      if (!result.ok) { msg.textContent = t('sendFailed'); toast(t('sendFailed')); return; }
      msg.textContent = result.offline ? t('savedOffline') : t('sent');
      form.reset(); toast(msg.textContent);
    });
  });
}
