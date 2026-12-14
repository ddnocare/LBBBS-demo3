// 集合/分类页：完整筛选器（对齐原站 P1-P3 共 28 个交互点）
import { $, $$, on, delegate, esc, money } from '../core/dom.js';
import { PRODUCTS, CATEGORIES, name, type, category, img, altImg, matKeys, resolveMats, finishKeys, widthBucket, shapeOf, colorOf, facets } from '../data/catalog.js';
import { t, fmt, getLang } from '../core/i18n.js';
import { page } from './page-shell.js';

const FACET_ZH = {
  'Bouclé': '圈绒', 'Chenille': '雪尼尔', 'Glass': '玻璃', 'Lacquer': '烤漆',
  'Leather': '皮革', 'Linen': '亚麻', 'Metal': '金属', 'Solid wood': '实木',
  'Stone': '石材', 'Velvet': '天鹅绒', 'Black': '黑色', 'Brown': '棕色',
  'Clear': '透明', 'Gold Tones': '金色', 'Grey': '灰色', 'Natural': '原木色',
  'White': '白色', 'Rectangular': '矩形', 'Round': '圆形', 'Oval': '椭圆形'
};
const flabel = v => getLang() === 'zh' ? (FACET_ZH[v] || v) : v;

const sorts = () => ({ featured: t('Featured'), az: t('Name A–Z'), za: t('Name Z–A'), priceAsc: t('Price ↑'), priceDesc: t('Price ↓') });
let sentinelObserver = null;

function card(p) {
  return `<a class="pv-card" href="#/product/${p.cat}/${p.slug}">
    <div class="pv-card-img"><img src="${img(p)}" alt="${esc(name(p))}" loading="lazy"><img class="pv-card-alt" src="${altImg(p)}" alt="" loading="lazy"></div>
    <div class="pv-card-body"><h3>${esc(name(p))} <span>| ${esc(type(p))}</span></h3><span class="pv-card-space">${esc(category(p))}</span></div>
  </a>`;
}

function filterPanel(key, label, options, selected, multi = true) {
  const opts = options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const txt = typeof o === 'string' ? o : o.label;
    const count = typeof o === 'object' && o.count != null ? ` <span class="fp-count">(${o.count})</span>` : '';
    const on = multi ? selected.includes(val) : selected === val;
    return `<button type="button" class="fp-opt ${on ? 'on' : ''}" data-key="${key}" data-val="${esc(val)}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${on}"><span class="fp-check">${multi ? (on ? '☑' : '☐') : (on ? '✓' : '')}</span> ${esc(txt)}${count}</button>`;
  }).join('');
  return `<div class="fp-group"><button type="button" class="fp-trigger" data-fp="${key}" aria-expanded="false">${esc(label)} <span class="fp-val">${selected.length ? esc(selected.join(', ')) : t('All')}</span> <span class="fp-caret">⌄</span></button>
    <div class="fp-panel" data-panel="${key}" hidden>${opts || '<p class="fp-none">—</p>'}</div></div>`;
}

export function renderListing(params = {}, meta = {}) {
  const space = params.space || '', tp = params.type || '', mat = params.mat || '';
  const shape = params.shape || '', finish = params.finish || '';
  const all = PRODUCTS;
  const base = space ? all.filter(p => p.cat === space) : all;
  const f = facets(base);
  const state = {
    space, type: tp, mat: mat ? [mat] : [],
    widths: [], colors: [], seats: [], seatHs: [],
    finishes: finish ? [finish] : [], shapes: shape ? [shape] : [],
    sort: 'featured', q: '', batch: 24
  };

  const optionCount = (arr, fn, multi = false) => arr.map(v => ({
    value: v, label: v,
    count: multi ? base.filter(p => fn(p).includes(v)).length : base.filter(p => fn(p) === v).length
  }));

  const body = page(`<div class="pv-page listing-page">
    <header class="pv-head"><p class="pv-eyebrow">${esc(t(meta.eyebrow || 'Explore'))}</p><h1>${esc(t(meta.title || 'Collections'))}</h1>
      <p class="pv-lede">${esc(fmt('Made to order, made to last. Browse {n} pieces across four spaces.', { n: all.length }))}</p></header>
    <div class="pv-toolbar">
      <input class="pv-search" id="fSearch" type="search" placeholder="${t('Search products…')}" aria-label="${t('Search products')}">
      <div class="pv-sort"><label>${t('Sort')}<select id="fSort">${Object.entries(sorts()).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label></div>
    </div>
    <div class="pv-fbar" id="fbar">
      ${filterPanel('space', t('Space'), [{ value: '', label: t('All spaces') }, ...optionCount(['living', 'dining', 'bedroom', 'study', 'sofas', 'tables'], p => p.cat).map(o => ({ ...o, label: t(CATEGORIES[o.value]?.name?.en || o.value) }))], state.space ? [state.space] : [], false)}
      ${filterPanel('type', t('Type'), [{ value: '', label: t('All types') }, ...optionCount(f.types, p => p.type.en).map(o => ({ ...o, label: t(o.label) }))], state.type ? [state.type] : [], false)}
      ${filterPanel('mat', t('Material'), optionCount(f.mats, matKeys, true).map(o => ({ ...o, label: flabel(o.label) })), state.mat, true)}
      ${filterPanel('finishes', t('Finish'), optionCount(f.finishes, finishKeys, true).map(o => ({ ...o, label: flabel(o.label) })), state.finishes, true)}
      ${filterPanel('widths', t('Width'), optionCount(f.widths, widthBucket), state.widths, true)}
      ${filterPanel('shapes', t('Shape'), optionCount(f.shapes, shapeOf).map(o => ({ ...o, label: flabel(o.label) })), state.shapes, true)}
      ${f.colors.length ? filterPanel('colors', t('Color'), optionCount(f.colors, colorOf).map(o => ({ ...o, label: flabel(o.label) })), state.colors, true) : ''}
      ${f.seats.length ? filterPanel('seats', t('Seats'), optionCount(f.seats, p => p.seats), state.seats, true) : ''}
      ${f.seatHs.length ? filterPanel('seatHs', t('Seat height'), optionCount(f.seatHs, p => p.seatH), state.seatHs, true) : ''}
    </div>
    <div class="pv-pills" id="pvPills"></div>
    <p class="pv-result-count" id="pvCount"></p>
    <div class="pv-grid" id="pvGrid"></div>
    <div class="pv-empty" id="pvEmpty" hidden>${t('No pieces match those filters.')} <a href="#/collections">${t('Clear all')}</a></div>
    <div class="pv-sentinel" id="pvSentinel"></div>
  </div>`);

  const grid = $('#pvGrid', body), count = $('#pvCount', body), empty = $('#pvEmpty', body), pills = $('#pvPills', body);
  const selected = key => key === 'space' || key === 'type' ? (state[key] ? [state[key]] : []) : state[key] || [];

  function filtered() {
    let list = all.filter(p => {
      if (state.space && p.cat !== state.space) return false;
      if (state.type && p.type.en !== state.type) return false;
      const wantedMats = state.mat.flatMap(resolveMats);
      if (wantedMats.length && !wantedMats.some(m => matKeys(p).includes(m))) return false;
      if (state.widths.length && !state.widths.includes(widthBucket(p))) return false;
      if (state.shapes.length && !state.shapes.includes(shapeOf(p))) return false;
      if (state.colors.length && !state.colors.includes(colorOf(p))) return false;
      if (state.seats.length && !state.seats.includes(p.seats)) return false;
      if (state.seatHs.length && !state.seatHs.includes(p.seatH)) return false;
      if (state.finishes.length && !state.finishes.some(f => finishKeys(p).includes(f))) return false;
      if (state.q) {
        const hay = (p.name.en + ' ' + p.name.zh + ' ' + p.type.en + ' ' + p.category.en + ' ' + (p.materials?.en || '')).toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    });
    if (state.sort === 'az') list.sort((a, b) => name(a).localeCompare(name(b)));
    if (state.sort === 'za') list.sort((a, b) => name(b).localeCompare(name(a)));
    if (state.sort === 'priceAsc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (state.sort === 'priceDesc') list.sort((a, b) => (b.price || 0) - (a.price || 0));
    return list;
  }

  let currentList = [];
  function paint(reset = true) {
    if (reset) state.batch = 24;
    currentList = filtered();
    count.textContent = t('resultsCount')(currentList.length);
    empty.hidden = currentList.length > 0;
    grid.innerHTML = currentList.slice(0, state.batch).map(card).join('');
    window.dispatchEvent(new CustomEvent('pz:grid-painted'));
    paintPills();
    updateFbar();
  }
  function paintPills() {
    const entries = [];
    for (const key of ['space', 'type', 'mat', 'widths', 'shapes', 'colors', 'seats', 'seatHs', 'finishes']) {
      for (const val of selected(key)) entries.push({ key, val });
    }
    pills.innerHTML = entries.length
      ? entries.map(e => `<button class="pv-pill" data-key="${e.key}" data-val="${esc(e.val)}">${esc(flabel(e.val))} <span>×</span></button>`).join('') + `<button class="pv-pill clear" id="pvClear">${t('Clear all')}</button>`
      : '';
  }
  function updateFbar() {
    $$('.fp-group', body).forEach(g => {
      const key = g.querySelector('.fp-trigger').dataset.fp;
      const vals = selected(key);
      const label = g.querySelector('.fp-val');
      if (label) label.textContent = vals.length ? vals.map(flabel).join(', ') : t('All');
      $$('.fp-opt', g).forEach(o => {
        const on = vals.includes(o.dataset.val);
        o.classList.toggle('on', on);
        o.setAttribute('aria-checked', String(on));
        const chk = $('.fp-check', o);
        if (chk) chk.textContent = o.getAttribute('role') === 'checkbox' ? (on ? '☑' : '☐') : (on ? '✓' : '');
      });
    });
  }
  function removeFilter(key, val) {
    if (key === 'space' || key === 'type') state[key] = '';
    else state[key] = state[key].filter(v => v !== val);
    paint();
  }

  // 筛选面板开合（互斥）
  const closePanels = () => $$('.fp-panel', body).forEach(p => { p.hidden = true; p.previousElementSibling?.setAttribute('aria-expanded', 'false'); });
  delegate(body, 'click', '.fp-trigger', (e, btn) => {
    e.stopPropagation();
    const panel = $(`[data-panel="${btn.dataset.fp}"]`, body);
    const willOpen = panel.hidden;
    closePanels();
    if (willOpen) { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
  });
  delegate(body, 'click', '.fp-opt', (e, opt) => {
    e.stopPropagation();
    const key = opt.dataset.key, val = opt.dataset.val;
    const multi = opt.getAttribute('role') === 'checkbox';
    if (multi) {
      state[key] = state[key] || [];
      const i = state[key].indexOf(val);
      if (i >= 0) state[key].splice(i, 1); else state[key].push(val);
    } else {
      state[key] = state[key] === val ? '' : val;
    }
    paint();
  });
  on(document, 'click', e => { if (!e.target.closest('.pv-fbar')) closePanels(); });
  on(document, 'keydown', e => { if (e.key === 'Escape') closePanels(); });
  delegate(pills, 'click', '.pv-pill:not(.clear)', (e, b) => removeFilter(b.dataset.key, b.dataset.val));
  delegate(pills, 'click', '#pvClear', () => {
    Object.assign(state, { space: '', type: '', mat: [], widths: [], colors: [], seats: [], seatHs: [], finishes: [], shapes: [], q: '' });
    $('#fSearch', body).value = ''; paint();
  });
  on($('#fSearch', body), 'input', e => { state.q = e.target.value; paint(); });
  on($('#fSort', body), 'change', e => { state.sort = e.target.value; paint(); });

  // 分批加载：每批 24，rootMargin 800px
  if ('IntersectionObserver' in window) {
    sentinelObserver?.disconnect();
    sentinelObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      if (state.batch < currentList.length) {
        state.batch += 24;
        grid.innerHTML = currentList.slice(0, state.batch).map(card).join('');
        window.dispatchEvent(new CustomEvent('pz:grid-painted'));
      }
    }, { rootMargin: '800px' });
    sentinelObserver.observe($('#pvSentinel', body));
  }
  paint();
}
