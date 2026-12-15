// 首页 Collections 跑马灯：对齐原站 9 个交互点
import { $, $$, on, esc, prefersReduced, isMobile } from '../core/dom.js';
import { PRODUCTS, name, type, category, img, altImg, dailyShuffle } from '../data/catalog.js';

export function initMarquee() {
  const track = $('#homeMarqueeTrack'), box = $('#homeMarquee');
  if (!track || !box || !PRODUCTS.length) return;

  const items = dailyShuffle(PRODUCTS.filter(p => ['living', 'dining', 'bedroom', 'study'].includes(p.cat)));
  const cardsHtml = () => items.map((p, i) => `<a class="product-card" href="#/product/${p.cat}/${p.slug}" data-cat="${p.cat}" data-slug="${p.slug}" data-mi="${i}" aria-label="${esc(name(p))} ${esc(type(p))}">
    <div class="product-card-img">
      <img src="${img(p)}" alt="${esc(name(p))}" loading="lazy">
      <img class="product-card-alt" src="${altImg(p)}" alt="" loading="lazy">
    </div>
    <div class="product-card-body"><h3>${esc(name(p))} | ${esc(type(p))}</h3><span class="product-card-type">${esc(category(p))}</span></div>
  </a>`).join('');
  track.innerHTML = cardsHtml() + cardsHtml();   // 两份拼接，半程回绕

  let half = 0;
  const measure = () => { half = track.scrollWidth / 2; };
  requestAnimationFrame(measure);
  on(window, 'resize', measure);
  on(window, 'load', measure);
  window.addEventListener('i18n:change', () => {
    const pos = half ? box.scrollLeft / (half * 2) : 0.5;
    track.innerHTML = cardsHtml() + cardsHtml();
    half = 0;
    requestAnimationFrame(() => { measure(); box.scrollLeft = pos * half * 2; });
  });

  // 回绕：> half 减 half，<=0 加 half（用 > 而非 >=，修 prev 失灵）
  on(box, 'scroll', () => {
    if (!half) return;
    if (box.scrollLeft > half) box.scrollLeft -= half;
    else if (box.scrollLeft <= 0) box.scrollLeft += half;
  }, { passive: true });
  requestAnimationFrame(() => { half && (box.scrollLeft = half); });

  let hoverPause = false, touchPause = false, down = false, momId = 0, autoHoldUntil = 0, lbOpen = false;
  window.addEventListener('pz:lightbox', e => lbOpen = e.detail.open);

  on(box, 'mouseenter', () => hoverPause = true);
  on(box, 'mouseleave', () => hoverPause = false);
  on(box, 'touchstart', () => { touchPause = true; clearTimeout(momId); }, { passive: true });
  on(box, 'touchend', () => { momId = setTimeout(() => touchPause = false, 2000); }, { passive: true });

  // 自动匀速 48px/s（仅桌面），整数像素累积防亚像素卡死
  const AUTO_V = 48;
  let frac = 0, last = performance.now();
  const tick = ts => {
    const dt = Math.min(64, ts - last); last = ts;
    if (!prefersReduced() && !isMobile() && !hoverPause && !touchPause && !down && !momId && !lbOpen && ts > autoHoldUntil) {
      const total = AUTO_V * dt / 1000 + frac;
      const int = Math.floor(total);
      frac = total - int;
      if (int) box.scrollLeft += int;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // 箭头：按卡距平滑滚动，期间暂停自动滚动 900ms
  const cardStep = () => {
    const c = $$('.product-card', track);
    return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : 412;
  };
  const arrow = dir => {
    const before = box.scrollLeft;
    autoHoldUntil = performance.now() + 900;
    box.scrollBy({ left: dir * cardStep(), behavior: prefersReduced() ? 'auto' : 'smooth' });
    // 越界时瞬移等价位置
    setTimeout(() => {
      if (half && (box.scrollLeft < 0 || box.scrollLeft > half * 2)) {
        box.scrollLeft = ((box.scrollLeft % half) + half) % half;
      }
    }, 500);
  };
  on($('#pzPrev'), 'click', () => arrow(-1));
  on($('#pzNext'), 'click', () => arrow(1));

  // 桌面拖拽惯性（×1.6、>6px、限幅 ±1600、0.995^dt、<6 停止）
  let startX = 0, startL = 0, lastX = 0, lastT = 0, fling = 0, moved = false;
  on(box, 'mousedown', e => {
    if (isMobile()) return;
    down = true; moved = false; startX = lastX = e.clientX;
    startL = box.scrollLeft; lastT = performance.now(); fling = 0;
    box.classList.add('dragging');
  });
  on(window, 'mousemove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    box.scrollLeft = startL - dx * 1.6;
    const now = performance.now(), dt = Math.max(1, now - lastT);
    fling = fling * 0.8 + (-(e.clientX - lastX) / dt * 1000) * 1.6 * 0.2;
    lastX = e.clientX; lastT = now;
  });
  on(window, 'mouseup', () => {
    if (!down) return;
    down = false; box.classList.remove('dragging');
    let v = Math.max(-1600, Math.min(1600, fling));
    const coast = () => { if (Math.abs(v) < 6) { momId = 0; return; } box.scrollLeft += v * 0.016; v *= Math.pow(0.995, 16); requestAnimationFrame(coast); };
    if (Math.abs(v) >= 6) { momId = 1; coast(); }
    setTimeout(() => moved = false, 50);
  });

  // 点卡片开灯箱（拖拽后抑制）
  on(track, 'click', e => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    e.preventDefault();
    if (moved) return;
    const p = PRODUCTS.find(x => x.slug === card.dataset.slug);
    if (p) window.dispatchEvent(new CustomEvent('pz:lightbox-open', { detail: { product: p } }));
  });
}
