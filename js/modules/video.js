// Hero 视频门禁：对齐原站 9 个交互点
import { $, prefersReduced } from '../core/dom.js';

export function initVideo() {
  const v = $('#heroVideo');
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    document.documentElement.classList.remove('video-gate');
    document.querySelectorAll('.gate-loader').forEach(n => n.remove());
  };
  if (!v || prefersReduced()) { release(); return; }

  const src = (window.innerWidth <= 768 ? (v.dataset.srcMobile || v.dataset.src) : v.dataset.src);
  if (!src) { release(); return; }

  // 门禁：playing / video 自身 error（捕获阶段，忽略 <source> 误报）/ 8 秒超时
  setTimeout(release, 8000);
  v.addEventListener('error', e => { if (e.target === v) release(); }, true);
  v.addEventListener('playing', () => { v.classList.add('playing'); release(); }, { once: true });

  let ready = false;
  const tryPlay = () => { try { const p = v.play(); if (p?.catch) p.catch(() => {}); } catch (e) {} };
  const readyPlay = () => {
    if (ready) return;
    ready = true;
    tryPlay();
  };
  ['loadeddata', 'canplay', 'canplaythrough', 'progress'].forEach(evt => v.addEventListener(evt, readyPlay, { once: true }));

  const source = document.createElement('source');
  source.src = src; source.type = 'video/mp4';
  v.appendChild(source);
  v.preload = 'auto';
  try { v.load(); tryPlay(); } catch (e) {}

  // 首次触摸/点击兜底
  const kick = () => { tryPlay(); window.removeEventListener('touchstart', kick); window.removeEventListener('click', kick); };
  window.addEventListener('touchstart', kick, { passive: true });
  window.addEventListener('click', kick);

  // 微信 WKWebView
  const wx = () => tryPlay();
  if (window.WeixinJSBridge) wx(); else document.addEventListener('WeixinJSBridgeReady', wx, { once: true });

  // 10 次 × 900ms 重试
  let tries = 0;
  const timer = setInterval(() => {
    if (!v.paused || v.currentTime > 0 || ++tries >= 10) { clearInterval(timer); release(); }
    else tryPlay();
  }, 900);

  // 回前台续播
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && v.paused && v.dataset.wasPlaying === '1') tryPlay();
    if (document.hidden) { v.dataset.wasPlaying = v.paused ? '0' : '1'; v.pause(); }
  });

  // 离屏暂停
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) tryPlay(); else v.pause();
    }), { threshold: 0.02 }).observe(v);
  }
}
