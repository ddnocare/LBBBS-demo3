// 静态资源路径解析：开发用本地 assets，上线改成 CDN 基址
import { setImageBase, getImageBase, setImageFallback, getImageFallback } from '../data/catalog.js';

export const CONFIG = {
  // 上线时把这里改成自己的 CDN，例如 https://cdn.yourdomain.com/yifan/
  imageBase: getImageBase(),
  imageFallback: getImageFallback(),
  web3formsKey: '',
  contactEmail: '',
  whatsapp: 'https://wa.me/8619878462906'
};

export const assetUrl = path => {
  if (/^https?:|^data:|^#/.test(path)) return path;
  return path;
};

export function configure(options = {}) {
  if (options.imageBase) { CONFIG.imageBase = options.imageBase; setImageBase(options.imageBase); }
  if (options.imageFallback !== undefined) { CONFIG.imageFallback = options.imageFallback; setImageFallback(options.imageFallback); }
  if (options.web3formsKey !== undefined) CONFIG.web3formsKey = options.web3formsKey;
  if (options.contactEmail) CONFIG.contactEmail = options.contactEmail;
  if (options.whatsapp) CONFIG.whatsapp = options.whatsapp;
}

export function initAssetFallback() {
  document.addEventListener('error', e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallbackApplied) return;
    const fallback = getImageFallback();
    if (!fallback) return;
    const src = img.currentSrc || img.src;
    if (!src || src.startsWith(fallback)) return;
    const base = getImageBase();
    const marker = /^https?:/i.test(base) ? new URL(base, location.href).pathname : base;
    const file = src.includes(marker) ? src.split(marker).pop() : src.split('/').pop();
    if (!file || !/\.(webp|png|jpe?g|avif|gif|svg)(?:\?|$)/i.test(file)) return;
    img.dataset.fallbackApplied = '1';
    img.src = fallback + file.split('?')[0];
  }, true);
}
