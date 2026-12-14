// 功能页面容器：渲染、返回、滚动状态
import { $, on } from '../core/dom.js';
import { retranslate } from '../core/i18n.js';

export function page(html) {
  const body = $('#pvBody');
  if (!body) return document.body;
  body.innerHTML = html;
  retranslate(body);
  const view = $('#pageView');
  if (view) view.hidden = false;
  document.body.classList.add('pv-open');
  window.scrollTo(0, 0);
  $('#pageView')?.scrollTo(0, 0);
  return body;
}

export function showHome() {
  const view = $('#pageView');
  if (view) view.hidden = true;
  document.body.classList.remove('pv-open');
  window.scrollTo(0, 0);
}

export function initPageShell() {
  on($('#pvBack'), 'click', () => {
    if (window.history.length > 1 && location.hash && location.hash !== '#/') history.back();
    else location.hash = '#/';
  });
}
