// localStorage 状态层：购物车、账户、订单、询盘、Cookie 同意
const KEY = {
  cart: 'pz-cart-v1',
  user: 'pz-user-v1',
  orders: 'pz-orders-v1',
  messages: 'pz-messages-v1',
  subs: 'pz-subs-v1',
  consent: 'pz-consent',
  guestOrder: 'pz-guest-order-'
};

export function read(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
export function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  emit('store:' + key, value);
}

// 极简事件总线
const listeners = new Map();
export function on(evt, fn) {
  if (!listeners.has(evt)) listeners.set(evt, new Set());
  listeners.get(evt).add(fn);
  return () => listeners.get(evt)?.delete(fn);
}
export function emit(evt, payload) { listeners.get(evt)?.forEach(fn => fn(payload)); }

/* ---- 购物车 ---- */
export const getCart = () => {
  const raw = read(KEY.cart, {});
  const clean = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
  for (const [k, v] of Object.entries(raw)) {
    if (typeof k === 'string' && k.includes(':') && /^[\w-]+:[\w-]+$/.test(k) && Number.isInteger(v) && v >= 1 && v <= 99) clean[k] = v;
  }
  return clean;
};
export const cartCount = () => Object.values(getCart()).reduce((a, b) => a + b, 0);
export function addToCart(id, qty = 1) {
  const c = getCart();
  c[id] = Math.max(1, Math.min(99, (c[id] || 0) + Math.max(1, Math.min(99, Number(qty) || 1))));
  write(KEY.cart, c);
  return c;
}
export function updateCart(id, qty) {
  const c = getCart();
  qty = Number(qty) || 0;
  if (qty < 1) delete c[id]; else c[id] = Math.min(99, qty);
  write(KEY.cart, c);
  return c;
}
export const clearCart = () => write(KEY.cart, {});

/* ---- 账户 / 订单 / 线索 ---- */
export const getUser = () => { const u = read(KEY.user, null); return u && typeof u === 'object' && !Array.isArray(u) ? u : null; };
export const setUser = u => write(KEY.user, u);
export const clearUser = () => { try { localStorage.removeItem(KEY.user); } catch (e) {} emit('store:user', null); };
const arr = key => { const v = read(key, []); return Array.isArray(v) ? v : []; };
export const getOrders = () => arr(KEY.orders);
export const addOrder = o => { const list = getOrders(); list.unshift(o); write(KEY.orders, list); return o; };
export const getMessages = () => arr(KEY.messages);
export const addMessage = m => { const list = getMessages(); list.unshift(m); write(KEY.messages, list); return m; };
export const getSubs = () => arr(KEY.subs).filter(x => typeof x === 'string');
export const addSub = email => { const list = getSubs(); if (!list.includes(email)) { list.push(email); write(KEY.subs, list); } return list; };

/* ---- Cookie 同意 ---- */
const YEAR = 365 * 864e5;
export function getConsent() {
  const c = read(KEY.consent, null);
  if (!c || !c.t || Date.now() - c.t > YEAR || !['accept', 'custom', 'decline'].includes(c.v)) return null;
  return c;
}
export function setConsent(v, cats) {
  const rec = { v, t: Date.now(), p: !!cats?.preferences, s: !!cats?.statistics, mk: !!cats?.marketing };
  write(KEY.consent, rec);
  return rec;
}
export const consentKey = KEY.consent;

// 统一购物车计数同步
export function bindCartCount(selector = '[data-cart-count], .nav-cart-count') {
  const sync = () => document.querySelectorAll(selector).forEach(n => n.textContent = cartCount());
  on('store:' + KEY.cart, sync);
  sync();
}

export { KEY };
