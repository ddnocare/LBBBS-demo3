// 滚动效果：reveal 渐显 / 锚点高亮 / 整屏吸附 / 返回顶部
import { $, $$, on, prefersReduced } from '../core/dom.js';
import { t } from '../core/i18n.js';

export function initScrollFX() {
  /* reveal */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(n => io.observe(n));
  } else reveals.forEach(n => n.classList.add('visible'));

  /* 锚点高亮 */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$('.primary-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { threshold: 0.4, rootMargin: '-80px 0px -50% 0px' });
    $$('main section[id]').forEach(s => io.observe(s));
  }

  /* 返回顶部 */
  let totop = $('.pz-totop');
  if (!totop) {
    totop = document.createElement('button');
    totop.className = 'pz-totop'; totop.setAttribute('aria-label', t('Back to top'));
    totop.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m5 15 7-7 7 7"/></svg>';
    document.body.appendChild(totop);
  }
  totop.setAttribute('aria-label', t('Back to top'));
  on(window, 'i18n:change', () => totop.setAttribute('aria-label', t('Back to top')));
  on(totop, 'click', () => window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }));
  on(window, 'scroll', () => totop.classList.toggle('on', window.scrollY > window.innerHeight), { passive: true });

  /* 整屏吸附（桌面滚轮翻页，5 个吸附点） */
  if (window.innerWidth >= 720 && !prefersReduced() && !matchMedia('(pointer:coarse)').matches) {
    const ids = ['hero', 'collections', 'journal', 'sustainability', 'about'];
    const tops = () => ids.map(id => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + window.scrollY : 0; });
    let acc = 0, last = 0, locked = false;
    on(window, 'wheel', e => {
      const lb = $('#lightbox'), sp = $('#navSearchPanel'), auth = $('#authModal');
      const modalOpen = ['pv-open', 'inq-open', 'lb-open', 'nav-open', 'ck-open'].some(c => document.body.classList.contains(c)) ||
        (lb && !lb.hidden) || (sp && !sp.hidden) || (auth && !auth.hidden);
      if (e.ctrlKey || locked || modalOpen ||
          e.target?.closest?.('.pz-marquee, .page-view, .inq-overlay, .ck-banner, .pz-auth-modal')) return;
      const now = performance.now();
      if (now - last > 220) acc = 0;
      acc += e.deltaY; last = now;
      if (Math.abs(acc) < 40) return;
      const dir = acc > 0 ? 1 : -1; acc = 0;
      const t = tops(), y = window.scrollY;
      const target = dir > 0 ? t.find(x => x > y + 30) : t.slice().reverse().find(x => x < y - 30);
      if (target != null) {
        locked = true;
        window.scrollTo({ top: target, behavior: 'smooth' });
        setTimeout(() => locked = false, 900);
      }
    }, { passive: true });
  }
}
