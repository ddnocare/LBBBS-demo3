// 产品目录服务：图片解析、双语取值、筛选维度、每日轮换
import { DATA } from './products.js';

// 图片基址：本地优先；默认不启用外链回退，部署时可配置自有 CDN
let IMAGE_BASE = 'assets/products/';
let IMAGE_FALLBACK = '';
export function setImageBase(base) { IMAGE_BASE = base.endsWith('/') ? base : base + '/'; }
export const getImageBase = () => IMAGE_BASE;
export function setImageFallback(base) { IMAGE_FALLBACK = base ? (base.endsWith('/') ? base : base + '/') : ''; }
export const getImageFallback = () => IMAGE_FALLBACK;

export const PRODUCTS = DATA.products;
export const CATEGORIES = DATA.categories;
export const TYPE_SLUG = DATA.typeSlug || {};
export const SLUGS = DATA.slugs || {};

export const findProduct = (cat, slug) => PRODUCTS.find(p => p.cat === cat && p.slug === slug) || PRODUCTS.find(p => p.slug === slug);
export const byCategory = cat => PRODUCTS.filter(p => p.cat === cat);
export const byType = type => PRODUCTS.filter(p => p.type.en.toLowerCase() === String(type).toLowerCase());

export const lang = () => (document.documentElement.lang || 'en').startsWith('zh') ? 'zh' : 'en';
export const name = p => p.name?.[lang()] || p.name?.en || '';
export const type = p => p.type?.[lang()] || p.type?.en || '';
export const category = p => p.category?.[lang()] || p.category?.en || '';
export const dims = p => p.dims?.[lang()] || p.dims?.en || '';
export const materials = p => p.materials?.[lang()] || p.materials?.en || '';
export const desc = p => p.desc?.[lang()] || p.desc?.en || '';

// 筛选分桶使用语言无关的原始字段，避免中英切换改变筛选结果
const both = v => [v?.en, v?.zh].filter(Boolean).join(' ');
export const stableMaterials = p => both(p.materials);
export const stableDesc = p => both(p.desc);
export const stableDims = p => p.dims?.en || p.dims?.zh || '';

export const img = p => p.img ? IMAGE_BASE + p.img.split('?')[0] : '';
export const altImg = p => (p.space || p.img) ? IMAGE_BASE + (p.space || p.img).split('?')[0] : '';
export const gallery = p => (p.gallery || []).map(f => IMAGE_BASE + f.split('?')[0]);

// 每日轮换：日期种子的 mulberry32 Fisher-Yates，同日固定、跨天换批
export function dailyShuffle(arr) {
  const d = new Date();
  let seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const rand = () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 筛选维度桶（对齐原站 products-data.js 的推导逻辑）
const MAT_BUCKETS = [
  ['Bouclé', /boucl|圈绒/i], ['Chenille', /chenille|雪尼尔/i], ['Velvet', /velvet|天鹅绒/i],
  ['Linen', /linen|亚麻/i], ['Leather', /leather|皮革|牛皮/i], ['Solid wood', /oak|walnut|ash|wood|橡木|胡桃|木/i],
  ['Stone', /marble|stone|大理石|石材/i], ['Metal', /steel|brass|metal|钢|金属/i], ['Glass', /glass|玻璃/i], ['Lacquer', /lacquer|烤漆/i]
];
export const matKeys = p => {
  const s = stableMaterials(p);
  return MAT_BUCKETS.filter(([, re]) => re.test(s)).map(([k]) => k);
};
// 导航深链的友好别名 -> 实际材质桶
const MAT_ALIASES = {
  Fabric: ['Bouclé', 'Chenille', 'Velvet', 'Linen'],
  Wood: ['Solid wood'],
  'Marble & Stone': ['Stone']
};
export const resolveMats = value => MAT_ALIASES[value] || [value];
// 导航沿用原站类型名，映射到数据中的实际类型
const TYPE_ALIASES = { Wardrobe: 'Tall cabinet' };
export const resolveType = value => TYPE_ALIASES[value] || value;
export const widthOf = p => {
  const dim = stableDims(p);
  const nums = dim.match(/\d+(?:\.\d+)?/g);
  return nums ? parseFloat(nums[0]) : null;
};
export const widthBucket = p => {
  const w = widthOf(p);
  if (w == null) return '—';
  if (w < 60) return '<60';
  if (w < 100) return '60-100';
  if (w < 140) return '100-140';
  if (w < 180) return '140-180';
  if (w < 220) return '180-220';
  return '220+';
};
const FINISH_BUCKETS = [
  ['Black', /black|ebon|黑色|乌木/i],
  ['White', /white|ivory|cream|白色|奶油/i],
  ['Grey', /grey|gray|灰色/i],
  ['Brown', /brown|tan|cognac|棕色|焦糖/i],
  ['Natural', /natural|oak|ash|原木|橡木|白蜡/i],
  ['Gold Tones', /gold|brass|金色|黄铜/i],
  ['Clear', /glass|clear|透明|玻璃/i]
];
export const finishKeys = p => {
  const s = [stableMaterials(p), p.color || '', stableDesc(p)].join(' ');
  return FINISH_BUCKETS.filter(([, re]) => re.test(s)).map(([k]) => k);
};
export const shapeOf = p => {
  if (p.shape) return p.shape;
  const d = stableDims(p);
  if (/Ø/i.test(d)) return 'Round';
  if (/oval/i.test(p.name?.en || '')) return 'Oval';
  return 'Rectangular';
};
export const colorOf = p => p.color || '';

// 所有可用维度值（按当前列表收敛）
export function facets(list) {
  const types = [...new Set(list.map(p => p.type.en))].sort();
  const mats = [...new Set(list.flatMap(matKeys))].sort();
  const widths = [...new Set(list.map(widthBucket))].filter(x => x !== '—').sort();
  const colors = [...new Set(list.map(colorOf).filter(Boolean))].sort();
  const seats = [...new Set(list.map(p => p.seats).filter(Boolean))].sort((a, b) => a - b);
  const seatHs = [...new Set(list.map(p => p.seatH).filter(Boolean))].sort((a, b) => a - b);
  const finishes = [...new Set(list.flatMap(finishKeys))].sort();
  const shapes = [...new Set(list.map(shapeOf))].sort();
  return { types, mats, widths, colors, seats, seatHs, finishes, shapes };
}
