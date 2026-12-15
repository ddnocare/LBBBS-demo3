// 产品灯箱：对齐原站 8 个交互点（手牌扇形 / 圆点 / 键盘 / 触摸）
import { $, $$, on, delegate, trapFocus } from '../core/dom.js';
import { name, type, category, materials, desc, img, altImg, gallery } from '../data/catalog.js';
import { t } from '../core/i18n.js';

let images = [], cur = 0, product = null, lastFocus = null;

function render() {
  const stage = $('#lbStage');
  if (!stage) return;
  stage.innerHTML = images.map((src, i) => {
    let p = i - cur;
    if (p > images.length / 2) p -= images.length;
    if (p < -images.length / 2) p += images.length;
    const ap = Math.abs(p);
    const hidden = ap > 2;
    const style = p === 0 ? '' :
      `transform:translateX(${p * 14}px) rotate(${p * 10}deg) scale(${1 - ap * 0.045});z-index:${30 - ap};opacity:${ap === 1 ? 1 : ap === 2 ? 0.55 : 0}`;
    return `<div class="pz-lb-scard ${p === 0 ? 'active' : ''}" style="${style}${hidden ? ';visibility:hidden' : ''}"><img src="${src}" alt=""></div>`;
  }).join('');
  $$('.pz-lb-dots i').forEach((d, i) => d.classList.toggle('on', i === cur));
  $$('.pz-lb-thumb').forEach((d, i) => d.classList.toggle('on', i === cur));
  const single = images.length <= 1;
  $('#lbPrev').hidden = single; $('#lbNext').hidden = single;
}

function open(p) {
  product = p; cur = 0; lastFocus = document.activeElement;
  images = [img(p), altImg(p), ...gallery(p)].filter((v, i, a) => v && a.indexOf(v) === i);
  $('#lbTitle').textContent = `${name(p)} | ${type(p)}`;
  $('#lbMeta').textContent = `${category(p)} · ${materials(p)}`;
  $('#lbDesc').textContent = desc(p);
  const detail = $('#lbDetail');
  if (detail) detail.href = `#/product/${p.cat}/${p.slug}`;
  const lb = $('#lightbox');
  lb.hidden = false; document.body.classList.add('lb-open');
  let dots = $('.pz-lb-dots', lb);
  if (!dots) { dots = document.createElement('div'); dots.className = 'pz-lb-dots'; lb.appendChild(dots); }
  dots.innerHTML = images.map((_, i) => `<i data-i="${i}" class="${i === 0 ? 'on' : ''}"></i>`).join('');
  const thumbs = $('#lbThumbs', lb);
  if (thumbs) {
    thumbs.innerHTML = images.map((src, i) => `<button type="button" class="pz-lb-thumb ${i === 0 ? 'on' : ''}" data-i="${i}" aria-label="${t('View image')} ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
    thumbs.scrollLeft = 0;
  }
  render();
  window.dispatchEvent(new CustomEvent('pz:lightbox', { detail: { open: true } }));
  setTimeout(() => $('#lbClose')?.focus(), 0);
}

function close() {
  const lb = $('#lightbox');
  if (lb.hidden) return;
  lb.hidden = true; document.body.classList.remove('lb-open');
  window.dispatchEvent(new CustomEvent('pz:lightbox', { detail: { open: false } }));
  lastFocus?.focus?.();
}

function move(dir) { cur = (cur + dir + images.length) % images.length; render(); }

export function initLightbox() {
  const lb = $('#lightbox');
  if (!lb) return;
  window.addEventListener('pz:lightbox-open', e => open(e.detail.product));
  on($('#lbClose'), 'click', close);
  on($('#lbDetail'), 'click', close);
  on($('#lbPrev'), 'click', () => move(-1));
  on($('#lbNext'), 'click', () => move(1));
  on(lb, 'click', e => { if (e.target === lb) close(); });
  delegate(lb, 'click', '.pz-lb-dots i', (e, dot) => { if (dot.dataset.i != null) { cur = Number(dot.dataset.i); render(); } });
  on($('#lbThumbs'), 'click', e => {
    const btn = e.target.closest('.pz-lb-thumb');
    if (btn) { cur = Number(btn.dataset.i); render(); }
  });
  on(document, 'keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { trapFocus(lb, e); return; }
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
  let sx = 0, sy = 0;
  on($('#lbStage'), 'touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  on($('#lbStage'), 'touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx > 0 ? -1 : 1);
  }, { passive: true });
}
