import { $ } from '../core/dom.js';
export function toast(msg) {
  let el = $('#commerceToast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'commerce-toast'; el.id = 'commerceToast';
    el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), 3000);
}
