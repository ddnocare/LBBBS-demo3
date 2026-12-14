// 意梵国际家居 · YIFAN 主入口：模块化装配
import { $, on } from './core/dom.js';
import { resolveType } from './data/catalog.js';
import { bindCartCount } from './core/store.js';
import { setLang, getLang } from './core/i18n.js';
import * as router from './core/router.js';

import { initHeader } from './modules/header.js';
import { initSearch } from './modules/search.js';
import { initMarquee } from './modules/marquee.js';
import { initLightbox } from './modules/lightbox.js';
import { initVideo } from './modules/video.js';
import { initCookie } from './modules/cookie.js';
import { initScrollFX } from './modules/scroll-fx.js';
import { initForms, initInquire } from './modules/forms.js';
import { initPageShell, showHome } from './modules/page-shell.js';
import { renderListing } from './modules/listing.js';
import { renderProduct, renderNotFound } from './modules/product.js';
import { renderCart, renderCheckout, renderAccount } from './modules/commerce.js';
import { renderJournal, renderArticle, renderAbout, renderInfo, renderComing } from './modules/content.js';
import { configure, initAssetFallback } from './modules/assets.js';

function registerRoutes() {
  router.setNotFound(renderNotFound);
  router.register('home', () => showHome());
  router.register('collections', () => renderListing({}, { title: 'Collections', eyebrow: 'Explore' }));
  router.register('collections/mat/:mat', p => renderListing({ mat: p.mat }, { title: 'Collections', eyebrow: 'Material' }));
  router.register('collections/finish/:finish', p => renderListing({ finish: p.finish }, { title: 'Collections', eyebrow: 'Finish' }));
  router.register('collections/shape/:shape', p => renderListing({ shape: p.shape }, { title: 'Collections', eyebrow: 'Shape' }));
  router.register('living', () => renderListing({ space: 'living' }, { title: 'Living', eyebrow: 'Space' }));
  router.register('dining', () => renderListing({ space: 'dining' }, { title: 'Dining', eyebrow: 'Space' }));
  router.register('bedroom', () => renderListing({ space: 'bedroom' }, { title: 'Bedroom', eyebrow: 'Space' }));
  router.register('study', () => renderListing({ space: 'study' }, { title: 'Study', eyebrow: 'Space' }));
  router.register('sofas', () => renderListing({ space: 'sofas' }, { title: 'Sofas', eyebrow: 'Space' }));
  router.register('tables', () => renderListing({ space: 'tables' }, { title: 'Tables', eyebrow: 'Space' }));
  router.register('type/:type', p => renderListing({ type: resolveType(p.type) }, { title: resolveType(p.type), eyebrow: 'Type' }));
  router.register('product/:cat/:slug', p => renderProduct(p));
  router.register('cart', renderCart);
  router.register('checkout', renderCheckout);
  router.register('account', renderAccount);
  router.register('journal', renderJournal);
  router.register('journal/:slug', p => renderArticle(p));
  router.register('about', renderAbout);
  ['contact', 'placing-an-order', 'shipping-returns', 'assembly-care', 'lifetime-guarantee', 'financing', 'payment', 'faq', 'privacy', 'terms'].forEach(key => {
    router.register(key, () => renderInfo(key));
  });
  router.register('coming/:name', p => renderComing(p.name));
}

function init() {
  // 可由部署环境覆盖：window.PZ_CONFIG = { imageBase, contactEmail, ... }
  configure(window.PZ_CONFIG || {});
  initAssetFallback();

  const loader = document.createElement('div');
  loader.className = 'gate-loader';
  loader.innerHTML = '<i></i><i></i><i></i><i></i><i></i>';
  document.body.appendChild(loader);

  initVideo();
  initHeader();
  initSearch();
  initScrollFX();
  initMarquee();
  initLightbox();
  initCookie();
  initForms();
  initInquire();
  initPageShell();
  bindCartCount();

  $$lang();
  setLang(getLang());
  registerRoutes();
  router.start();
}

function $$lang() {
  const apply = (lang, e) => {
    e.preventDefault();
    setLang(lang);
    router.resolve();
    const details = e.currentTarget.closest('details');
    if (details) details.open = false;
  };
  document.querySelectorAll('[data-lang-zh]').forEach(a => on(a, 'click', e => apply('zh', e)));
  document.querySelectorAll('[data-lang-en]').forEach(a => on(a, 'click', e => apply('en', e)));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
