// 导航搜索面板：对齐原站 11 个交互点
import { $, $$, on, delegate, esc } from '../core/dom.js';
import { PRODUCTS, name, type, category, img, dailyShuffle, byCategory } from '../data/catalog.js';
import { t } from '../core/i18n.js';

const POPULAR_EN = ['Sofa', 'Desk', 'Bed', 'Armchair', 'Babel', 'Womb', 'Panton', 'Arena', 'Wishbone', 'Noguchi'];
const POPULAR_ZH = ['沙发', '书桌', '床', '椅子', 'Babel', 'Womb', 'Panton', 'Arena', 'Wishbone', 'Noguchi'];

export function initSearch() {
  const btn = $('#navSearchBtn'), panel = $('#navSearchPanel'), input = $('#navSearchInput');
  const results = $('#nspResults'), title = $('#nspTitle'), links = $('#nspLinks');
  const header = $('#siteHeader');
  if (!btn || !panel) return;
  title.textContent = t('suggested');

  let index = [];
  const buildIndex = () => {
    index = PRODUCTS.map(p => ({
      cat: p.cat,
      url: `#/product/${p.cat}/${p.slug}`,
      img: img(p),
      name: name(p), type: type(p), space: category(p),
      hay: (p.name.en + ' ' + p.name.zh + ' ' + p.type.en + ' ' + p.type.zh).toLowerCase()
    }));
  };
  buildIndex();

  const popular = () => (document.documentElement.lang || '').startsWith('zh') ? POPULAR_ZH : POPULAR_EN;
  const renderPopular = () => {
    links.innerHTML = popular().map(x => `<a href="#/collections" data-q="${esc(x)}">${esc(x)}</a>`).join('');
  };
  renderPopular();
  window.addEventListener('i18n:change', renderPopular);

  const card = it => `<a class="nsp-card" href="${it.url}">
    <img src="${it.img}" alt="" loading="lazy"><span>${esc(it.name)} | ${esc(it.type)}</span><small>${esc(it.space)}</small></a>`;

  function render(q) {
    q = q.trim().toLowerCase();
    let list, heading;
    if (!q) {
      heading = t('suggested');
      list = dailyShuffle(index.filter(it => ['living', 'dining', 'bedroom', 'study'].includes(it.cat)))
        .reduce((acc, it) => {
          const g = acc.find(x => x.cat === it.cat);
          if (g && g.items.length < 4) g.items.push(it);
          else if (!g) acc.push({ cat: it.cat, items: [it] });
          return acc;
        }, []).flatMap(g => g.items);
    } else {
      heading = `${t('results')} “${q}”`;
      list = index.filter(it => it.hay.includes(q)).slice(0, 12);
    }
    title.textContent = heading;
    panel.classList.toggle('searching', !!q);
    results.innerHTML = list.length ? list.slice(0, 12).map(card).join('') : `<p class="ns-empty">${t('noResults')}</p>`;
  }

  window.addEventListener('i18n:change', () => {
    buildIndex();
    title.textContent = t('suggested');
    if (!panel.hidden) render(input.value || '');
  });

  const open = () => {
    if (window.__pzCloseMega) window.__pzCloseMega();
    const nav = $('#primaryNav');
    if (nav?.classList.contains('open')) $('#navToggle')?.click();
    panel.hidden = false;
    header.classList.add('search-open', 'mega-open');
    btn.setAttribute('aria-expanded', 'true');
    window.__pzSearchOpen = true;
    input.value = ''; render('');
    // top = header 底 - 1px
    panel.style.top = Math.round(header.getBoundingClientRect().bottom - 1) + 'px';
    setTimeout(() => input.focus(), 80);
  };
  const close = () => {
    panel.hidden = true;
    header.classList.remove('search-open');
    if (!window.__pzMegaHover) header.classList.remove('mega-open');
    btn.setAttribute('aria-expanded', 'false');
    window.__pzSearchOpen = false;
  };
  window.__pzCloseSearch = close;

  on(btn, 'click', e => { e.stopPropagation(); panel.hidden ? open() : close(); });
  on($('#navSearchClose'), 'click', close);
  on(input, 'input', () => render(input.value));
  on(input, 'keydown', e => {
    if (e.key === 'Enter') { const first = $('.nsp-card', results); if (first) first.click(); }
  });
  delegate(links, 'click', '[data-q]', (e, a) => {
    e.preventDefault();
    input.value = a.dataset.q; render(input.value); input.focus();
  });
  const step = dir => {
    const cards = $$('.nsp-card', results);
    const s = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 196;
    results.scrollBy({ left: dir * s, behavior: 'smooth' });
  };
  on($('#nspPrev'), 'click', () => step(-1));
  on($('#nspNext'), 'click', () => step(1));

  // 结果卡片桌面拖拽惯性
  let down = false, startX = 0, startL = 0, lastX = 0, lastT = 0, fling = 0, moved = false;
  on(results, 'mousedown', e => {
    if (window.innerWidth < 920) return;
    down = true; moved = false; startX = lastX = e.clientX; startL = results.scrollLeft; lastT = performance.now(); fling = 0;
  });
  on(window, 'mousemove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    results.scrollLeft = startL - dx * 1.6;
    const now = performance.now(), dt = Math.max(1, now - lastT);
    fling = fling * 0.8 + (-(e.clientX - lastX) / dt * 1000) * 1.6 * 0.2;
    lastX = e.clientX; lastT = now;
  });
  on(window, 'mouseup', () => {
    if (!down) return;
    down = false;
    let v = Math.max(-1600, Math.min(1600, fling));
    const coast = () => { if (Math.abs(v) < 6) return; results.scrollLeft += v * 0.016; v *= Math.pow(0.995, 16); requestAnimationFrame(coast); };
    if (Math.abs(v) >= 6) coast();
    setTimeout(() => moved = false, 50);
  });
  on(results, 'click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  on(document, 'click', e => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) close();
  });
  on(document, 'keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
}
