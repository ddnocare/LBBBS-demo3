// Hash 路由：与首页锚点共存
const routes = new Map();
const handlers = { notFound: null, change: [] };
let current = null;

export function register(pattern, handler) {
  // pattern 支持 ':param' 段
  const keys = [];
  const re = new RegExp('^' + pattern.split('/').map(seg => {
    if (seg.startsWith(':')) { keys.push(seg.slice(1)); return '([^/]+)'; }
    return seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('/') + '$');
  routes.set(re, { handler, keys });
}

export function parse() {
  const hash = location.hash || '';
  // 首页锚点（#top / #collections / #about）交给浏览器原生滚动，不走功能页路由
  if (hash && !hash.startsWith('#/')) return { name: 'anchor', anchor: hash.slice(1), full: hash };
  let raw = hash.replace(/^#\/?/, '');
  try { raw = decodeURIComponent(hash).replace(/^#\/?/, ''); } catch (_) { /* 畸形百分号编码保持原样 */ }
  if (!raw) return { name: 'home', parts: [], full: '' };
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || 'home', parts: parts.slice(1), full: raw };
}

export function match(route) {
  const path = [route.name, ...(route.parts || [])].join('/');
  for (const [re, entry] of routes) {
    const m = path.match(re);
    if (m) {
      const params = {};
      entry.keys.forEach((k, i) => {
        try { params[k] = decodeURIComponent(m[i + 1]); } catch (_) { params[k] = m[i + 1]; }
      });
      return { handler: entry.handler, params };
    }
  }
  return null;
}

export function resolve() {
  const route = parse();
  const found = match(route);
  current = route;
  if (route.name === 'anchor') {
    // 原生锚点：不重绘功能页，让浏览器处理滚动
  } else if (found) {
    found.handler(found.params, route);
  } else if (route.name !== 'home') {
    handlers.notFound?.(route);
  }
  handlers.change.forEach(fn => fn(route));
  return route;
}

export const getCurrent = () => current;
export const setNotFound = fn => { handlers.notFound = fn; };
export const onChange = fn => { handlers.change.push(fn); };
export const go = hash => { if (location.hash === hash) resolve(); else location.hash = hash; };

export function start() {
  window.addEventListener('hashchange', resolve);
  resolve();
}
