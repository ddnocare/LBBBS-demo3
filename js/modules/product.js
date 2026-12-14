// 产品详情页
import { $, $$, on, esc, clamp } from '../core/dom.js';
import { PRODUCTS, findProduct, name, type, category, dims, materials, desc, img, altImg, gallery, byCategory } from '../data/catalog.js';
import { addToCart } from '../core/store.js';
import { toast } from './toast.js';
import { page } from './page-shell.js';
import { t } from '../core/i18n.js';

export function renderProduct(params) {
  const p = findProduct(params.cat, params.slug);
  if (!p) { renderNotFound(); return; }
  const imgs = [img(p), altImg(p), ...gallery(p)].filter((v, i, a) => v && a.indexOf(v) === i);
  const related = byCategory(p.cat).filter(x => x.slug !== p.slug).slice(0, 4);
  const body = page(`<div class="pv-page product-page">
    <nav class="pv-crumb"><a href="#/">${t('Home')}</a> / <a href="#/${p.cat}">${esc(category(p))}</a> / ${esc(name(p))}</nav>
    <div class="pd-grid">
      <div class="pd-media">
        <div class="pd-main"><img id="pdMain" src="${imgs[0]}" alt="${esc(name(p))}"></div>
        <div class="pd-thumbs">${imgs.map((u, i) => `<button class="pd-thumb ${i === 0 ? 'on' : ''}" data-src="${u}" aria-label="${t('View image')} ${i + 1}"><img src="${u}" alt=""></button>`).join('')}</div>
      </div>
      <div class="pd-info">
        <p class="pv-eyebrow">${esc(category(p))} · ${esc(type(p))}</p>
        <h1 id="pdName">${esc(name(p))}</h1>
        <p class="pd-desc">${esc(desc(p))}</p>
        <dl class="pd-spec">
          <div><dt>${t('dimensions')}</dt><dd>${esc(dims(p))}</dd></div>
          <div><dt>${t('materials')}</dt><dd>${esc(materials(p))}</dd></div>
          <div><dt>${t('lead')}</dt><dd>${esc(p.lead || '45')} ${t('days, made to order')}</dd></div>
        </dl>
        <div class="pd-actions">
          <div class="pd-qty"><button data-step="-1" aria-label="${t('Decrease')}">−</button><input id="pdQty" type="number" value="1" min="1" max="99" aria-label="${t('qty')}"><button data-step="1" aria-label="${t('Increase')}">+</button></div>
          <button class="pv-btn pv-btn-primary" id="pdAdd">${t('addCart')}</button>
        </div>
        <button class="pv-btn pv-btn-ghost" id="pdInquire" data-inquire>${t('inquire')}</button>
        <p class="pd-note">${t('Every piece is made to order in Foshan. Contact us for finish and size customization.')}</p>
      </div>
    </div>
    ${related.length ? `<section class="pd-related"><h2>${t('You may also like')}</h2><div class="pv-grid">${related.map(x => `<a class="pv-card" href="#/product/${x.cat}/${x.slug}"><div class="pv-card-img"><img src="${img(x)}" alt=""><img class="pv-card-alt" src="${altImg(x)}" alt=""></div><div class="pv-card-body"><h3>${esc(name(x))} <span>| ${esc(type(x))}</span></h3><span class="pv-card-space">${esc(category(x))}</span></div></a>`).join('')}</div></section>` : ''}
  </div>`);

  $$('.pd-thumb', body).forEach(btn => on(btn, 'click', () => {
    $('#pdMain', body).src = btn.dataset.src;
    $$('.pd-thumb', body).forEach(x => x.classList.toggle('on', x === btn));
  }));
  const qtyInput = $('#pdQty', body);
  const clampQty = () => { qtyInput.value = clamp(Number(qtyInput.value) || 1, 1, 99); };
  $$('.pd-qty button', body).forEach(btn => on(btn, 'click', () => {
    qtyInput.value = clamp((Number(qtyInput.value) || 1) + Number(btn.dataset.step), 1, 99);
  }));
  on(qtyInput, 'change', clampQty);
  on(qtyInput, 'blur', clampQty);
  on($('#pdAdd', body), 'click', e => {
    const btn = e.currentTarget; btn.disabled = true;
    addToCart(p.cat + ':' + p.slug, $('#pdQty', body).value);
    toast(name(p) + ' ' + t('added to cart'));
    setTimeout(() => btn.disabled = false, 600);
  });
  on($('#pdInquire', body), 'click', () => window.dispatchEvent(new CustomEvent('pz:inquire', { detail: { product: name(p) } })));
}

export function renderNotFound() {
  page(`<div class="pv-page coming-page"><p class="pv-eyebrow">404</p><h1>${t('Page not found')}</h1>
    <p class="pv-lede">${t('The page you are looking for does not exist.')}</p><a class="pv-btn pv-btn-primary" href="#/">${t('Back to home')}</a></div>`);
}
