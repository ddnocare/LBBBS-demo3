// Cookie 同意弹窗：分类开关 / 详情 / 焦点陷阱 / 可重复打开
import { $, $$, on } from '../core/dom.js';
import { getConsent, setConsent } from '../core/store.js';
import { t, retranslate } from '../core/i18n.js';

export function initCookie() {
  const cats = [
    ['necessary', 'p', 'Necessary', true],
    ['preferences', 'p', 'Preferences', false],
    ['statistics', 's', 'Statistics', false],
    ['marketing', 'mk', 'Marketing', false]
  ];
  let banner = null, previousFocus = null, hideTimer = null;

  const focusables = () => $$('button:not([disabled]), input:not([disabled]), a[href]', banner || document.body);

  const build = () => {
    const saved = getConsent();
    const checked = (catKey, savedKey) => {
      if (catKey === 'necessary') return true;
      return saved ? !!saved[savedKey] : false;
    };
    banner = document.createElement('div');
    banner.className = 'ck-banner'; banner.id = 'ckBanner';
    banner.setAttribute('role', 'dialog'); banner.setAttribute('aria-modal', 'true');
    banner.setAttribute('aria-labelledby', 'ckdTitle');
    banner.setAttribute('data-i18n-auto', '');
    banner.innerHTML = `<div class="ck-dialog">
      <button class="ckd-close" id="ckClose" aria-label="Close" data-i18n-aria="Close">×</button>
      <h2 class="ckd-title" id="ckdTitle" data-i18n="cookieTitle">This website uses cookies</h2>
      <p class="ckd-lead"><span data-i18n="This website uses cookies to give you the best browsing experience.">This website uses cookies to give you the best browsing experience.</span> <a href="#/privacy" data-i18n="Privacy Policy">Privacy Policy</a></p>
      <div class="ckd-cats">${cats.map(([k, sk, label, locked]) => `
        <label class="ckd-cat"><span data-i18n="${label}">${label}</span><span class="ckd-switch">
          <input type="checkbox" ${checked(k, sk) ? 'checked' : ''} ${locked ? 'disabled' : ''} data-cat="${k}" role="switch" aria-label="${label}" data-i18n-aria="${label}">
          <span class="ckd-track"><span class="ckd-knob"></span></span>
        </span></label>`).join('')}</div>
      <div class="ckd-details">
        <button class="ckd-details-toggle" id="ckDetailsToggle" aria-expanded="false" data-i18n-skip>${t('showDetails')} ›</button>
        <div id="ckDetails" hidden>
          <p><strong data-i18n="necessary">Necessary</strong> — <span data-i18n="core navigation, cart and security.">core navigation, cart and security.</span></p>
          <p><strong data-i18n="preferences">Preferences</strong> — <span data-i18n="remembers your language and display choices.">remembers your language and display choices.</span></p>
          <p><strong data-i18n="statistics">Statistics</strong> — <span data-i18n="anonymous usage measurement.">anonymous usage measurement.</span></p>
          <p><strong data-i18n="marketing">Marketing</strong> — <span data-i18n="relevant communications and remarketing.">relevant communications and remarketing.</span></p>
        </div>
      </div>
      <div class="ckd-actions">
        <button class="ckd-btn" id="ckDecline" data-i18n="decline">Decline</button>
        <button class="ckd-btn" id="ckCustom" data-i18n="allowSelection">Allow selection</button>
        <button class="ckd-btn ckd-primary" id="ckAccept" data-i18n="allowAll">Allow all</button>
      </div>
    </div>`;
    document.body.appendChild(banner);
    retranslate(banner);

    const hide = () => {
      banner.classList.remove('ck-show'); document.body.classList.remove('ck-open');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        hideTimer = null;
        banner.hidden = true;
        previousFocus?.focus?.({ preventScroll: true });
      }, 280);
    };
    const choose = v => {
      const picked = {};
      $$('input[data-cat]', banner).forEach(i => picked[i.dataset.cat] = i.disabled ? true : i.checked);
      const c = { p: picked.preferences, s: picked.statistics, mk: picked.marketing };
      if (v === 'accept') { c.p = true; c.s = true; c.mk = true; }
      if (v === 'decline') { c.p = false; c.s = false; c.mk = false; }
      setConsent(v, c);
      try { window.fbq?.('consent', v === 'accept' || (v === 'custom' && c.mk) ? 'grant' : 'revoke'); } catch (e) {}
      hide();
    };

    on($('#ckAccept'), 'click', () => choose('accept'));
    on($('#ckCustom'), 'click', () => choose('custom'));
    on($('#ckDecline'), 'click', () => choose('decline'));
    on($('#ckClose'), 'click', () => choose('decline'));
    const syncDetailsToggle = () => {
      const btn = $('#ckDetailsToggle', banner), d = $('#ckDetails', banner);
      if (!btn || !d) return;
      btn.textContent = d.hidden ? t('showDetails') + ' ›' : t('hideDetails');
    };
    on($('#ckDetailsToggle'), 'click', e => {
      const d = $('#ckDetails'); d.hidden = !d.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!d.hidden));
      syncDetailsToggle();
    });
    on(banner, 'keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); choose('decline'); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  };

  const show = () => {
    if (!banner) build();
    clearTimeout(hideTimer); hideTimer = null;
    previousFocus = document.activeElement;
    banner.hidden = false;
    void banner.offsetWidth;
    banner.classList.add('ck-show');
    document.body.classList.add('ck-open');
    setTimeout(() => $('#ckClose', banner)?.focus({ preventScroll: true }), 50);
  };

  window.addEventListener('i18n:change', () => {
    retranslate(banner);
    if (banner) {
      const btn = $('#ckDetailsToggle', banner), d = $('#ckDetails', banner);
      if (btn && d) btn.textContent = d.hidden ? t('showDetails') + ' ›' : t('hideDetails');
    }
  });
  if (!getConsent()) show();
  window.__pzConsentOpen = show;
  window.__pzConsentReset = () => { try { localStorage.removeItem('pz-consent'); } catch (e) {} location.reload(); };
  document.querySelectorAll('[data-consent-open]').forEach(n => on(n, 'click', () => show()));
}
