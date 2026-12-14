// DOM 工具
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const on = (node, type, fn, opts) => { node?.addEventListener(type, fn, opts); return () => node?.removeEventListener(type, fn, opts); };
export const delegate = (root, type, sel, fn, opts) => on(root, type, e => {
  const t = e.target.closest(sel);
  if (t && root.contains(t)) fn(e, t);
}, opts);
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const money = n => '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isMobile = () => window.innerWidth < 720;
export const isDesktop = () => window.innerWidth >= 920;
