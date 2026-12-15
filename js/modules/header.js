// 导航：移动抽屉 / 飞行菜单 / 滚动状态（对齐原站 21 个交互点）
import { $, $$, on, delegate, isDesktop } from '../core/dom.js';
import { t } from '../core/i18n.js';

export function initHeader() {
  const header = $('#siteHeader'), toggle = $('#navToggle'), nav = $('#primaryNav'), backdrop = $('#navBackdrop');

  /* 移动抽屉 */
  const syncSubToggle = li => {
    const b = li.querySelector('.mobile-subnav-toggle');
    if (!b) return;
    const open = li.classList.contains('open');
    const label = b.querySelector('span');
    if (label) label.textContent = open ? '−' : '+';
    b.setAttribute('aria-expanded', String(open));
  };
  const closeMenu = () => {
    toggle?.classList.remove('open'); nav?.classList.remove('open');
    if (backdrop) { backdrop.classList.remove('show'); setTimeout(() => backdrop.hidden = true, 300); }
    document.body.classList.remove('nav-open');
    $$('.has-submenu.open').forEach(li => li.classList.remove('open'));
    $$('.has-submenu').forEach(syncSubToggle);
    if (window.__pzCloseMega) window.__pzCloseMega();
    toggle?.setAttribute('aria-label', t('menuOpen'));
  };
  const openMenu = () => {
    header.classList.remove('home-nav-hidden');
    toggle?.classList.add('open'); nav?.classList.add('open');
    if (backdrop) { backdrop.hidden = false; requestAnimationFrame(() => backdrop.classList.add('show')); }
    document.body.classList.add('nav-open');
    toggle?.setAttribute('aria-label', t('menuClose'));
  };
  on(toggle, 'click', () => toggle.classList.contains('open') ? closeMenu() : openMenu());
  on(backdrop, 'click', closeMenu);

  /* 飞行菜单 */
  const setOpen = (li, open) => {
    li.classList.toggle('open', open);
    li.querySelector(':scope > a')?.setAttribute('aria-expanded', String(open));
    syncSubToggle(li);
    if (open) {
      $$('.has-submenu.open').forEach(x => { if (x !== li) setOpen(x, false); });
      if (window.__pzCloseSearch) window.__pzCloseSearch();
      const fly = li.querySelector('.fly');
      if (fly && isDesktop()) {
        // 对齐按钮左缘，右侧留 16px
        const r = li.getBoundingClientRect();
        const w = fly.offsetWidth || 520;
        const left = Math.max(16, Math.min(r.left, window.innerWidth - w - 16));
        fly.style.left = (left - r.left) + 'px';
        fly.style.transform = 'none';
      }
    } else {
      const fly = li.querySelector('.fly');
      if (fly) fly.style.left = '';
    }
    const any = !!$('.has-submenu.open');
    window.__pzMegaHover = any;
    header.classList.toggle('mega-open', any || window.__pzSearchOpen);
  };
  window.__pzCloseMega = () => $$('.has-submenu.open').forEach(li => setOpen(li, false));

  // 移动端动态 +/− 按钮
  const ensureToggle = li => {
    if (isDesktop() || li.querySelector('.mobile-subnav-toggle')) return;
    const b = document.createElement('button');
    b.className = 'mobile-subnav-toggle'; b.type = 'button';
    b.innerHTML = '<span>+</span>';
    b.setAttribute('aria-label', t('Expand submenu'));
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', e => { e.stopPropagation(); setOpen(li, !li.classList.contains('open')); });
    li.appendChild(b);
  };
  $$('.has-submenu').forEach(li => {
    ensureToggle(li);
    const a = li.querySelector(':scope > a');
    on(a, 'click', e => {
      if (isDesktop()) { e.preventDefault(); e.stopImmediatePropagation(); setOpen(li, !li.classList.contains('open')); }
      else { e.preventDefault(); setOpen(li, !li.classList.contains('open')); }
    });
  });

  // fly 两列联动：桌面切换右侧分组，移动端保持直链导航
  $$('.submenu.fly').forEach(fly => {
    const links = $$('[data-fly]', fly);
    const activate = (key) => {
      links.forEach(x => x.classList.toggle('on', !!key && x.dataset.fly === key));
      $$('.fly-subs', fly).forEach(x => x.classList.toggle('on', !!key && x.dataset.for === key));
    };
    links.forEach(a => on(a, 'click', e => {
      if (!isDesktop()) return;
      e.preventDefault(); e.stopPropagation();
      activate(a.dataset.fly);
    }));
    activate('');
  });

  // 手机端点子链接后收起抽屉，避免遮住落地页
  delegate(nav, 'click', '.submenu a', closeMenu);
  on(document, 'click', e => { if (!e.target.closest('.has-submenu')) window.__pzCloseMega(); });

  /* 滚动状态：实心化 / 自动隐藏 / --mega-gap */
  const syncGap = () => {
    const row = $('.primary-nav', header);
    if (!row) return;
    const gap = Math.round(header.getBoundingClientRect().bottom - row.getBoundingClientRect().bottom) - 1;
    header.style.setProperty('--mega-gap', gap + 'px');
  };
  let lastY = window.scrollY;
  let wasDesktop = isDesktop();
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    const engaged = header.classList.contains('mega-open') || header.classList.contains('search-open') || nav?.classList.contains('open');
    if (!engaged) {
      const d = y - lastY;
      if (d > 6 && y > 120) header.classList.add('home-nav-hidden');
      else if (d < -6 || y <= 80) header.classList.remove('home-nav-hidden');
    }
    lastY = y; syncGap();
  };
  on(window, 'scroll', onScroll, { passive: true });
  on(window, 'resize', () => {
    const desktop = isDesktop();
    if (desktop !== wasDesktop) {
      closeMenu();
      header.classList.remove('home-nav-hidden');
      wasDesktop = desktop;
    }
    syncGap();
  });
  on(document, 'keydown', e => {
    if (e.key === 'Escape') { closeMenu(); window.__pzCloseMega(); }
  });
  onScroll();
  window.__pzHeader = { closeMenu, setOpen };
}
