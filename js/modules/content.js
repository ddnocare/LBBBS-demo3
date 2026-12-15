// 内容页：Journal / Article / About / 信息页 / Coming soon
import { $ } from '../core/dom.js';
import { esc } from '../core/dom.js';
import { t, fmt } from '../core/i18n.js';
import { assetUrl } from './assets.js';
import { findProduct, name, type } from '../data/catalog.js';
import { page } from './page-shell.js';

const ARTICLES = [
  { slug: 'rust-check-cream', date: 'Oct 13, 2026', title: 'Rust, Check, and Cream', img: 'journal-rust-hero.webp', ex: 'Three arrivals that share a quiet confidence: the Damier checkerboard cabinet in oak and ebonized oak, the Arena armchair in cream bouclé, and the Hermes chair in rust botanical jacquard.', body: ['The autumn floor is a study in restraint. Three new pieces arrive together, each with a distinct voice, yet all sharing the same quiet confidence that defines a YIFAN room.', 'The Damier cabinet pairs oak with ebonized oak in a checkerboard marquetry grid, its zigzag door reveal rewarding a second look. In the dining room, the Mackintosh table carries the same idea into end-grain oak.', 'The Arena armchair brings a soft counterpoint: a cream bouclé shell with twin arched cutouts, quiet in color and generous in shape.', 'The Hermes chair adds warmth in rust botanical jacquard. Fully upholstered, it holds a corner without asking for attention.'] },
  { slug: 'the-long-view', date: 'Sep 28, 2026', title: 'The Long View', img: 'journal-rust-hero.webp', ex: 'On designing for the tenth year rather than the first season.', body: ['There is a particular kind of furniture that never announces itself. You stop noticing it because it has become part of the rhythm of the room.', 'That invisibility is not an absence of design. It is design that has done its work so thoroughly that only the living remains visible.', 'We think about the tenth year when we draw a chair. Will the joint still be tight? Will the leather have grown into its shape?', 'The pieces that survive are not the loudest. They are the ones that were never trying to be the center of attention.'] },
  { slug: 'material-notes-oak', date: 'Sep 06, 2026', title: 'Material Notes: Oak', img: 'eco-full.webp', ex: 'A closer look at the timber at the heart of the collection.', body: ['Oak is the most honest material in the workshop. It takes a finish beautifully, but it also remembers everything.', 'We choose our timber carefully and let it rest before it becomes a table. Rushing this step makes a piece tired by year five.', 'Left open, oak moves with the seasons. It is not a flaw to be engineered away but a quality to be designed around.', 'The goal is not to freeze the material in time. It is to give it a form graceful enough to change inside.'] }
];

const FEATURED = {
  'rust-check-cream': [['living', 'damier-cabinet'], ['living', 'arena-chair'], ['bedroom', 'hermes-chair']]
};

const INFO = {
  contact: { title: 'Contact', eyebrow: 'Get in touch', lead: 'Tell us about your space. We reply within one working day.', html: `<div class="pv-info-grid"><div><h2>Studio</h2><p>意梵国际家居 · YIFAN</p><h2>Direct</h2><p><a href="https://wa.me/8619878462906" target="_blank" rel="noopener">+86-19878462906 (<span data-i18n="WhatsApp / WeChat">WhatsApp / WeChat</span>)</a><br><a href="#/contact">Send an inquiry →</a></p></div><div><form class="pv-form" id="contactForm"><h2>Send an inquiry</h2><label><span>Name</span><input name="name" required></label><label><span>Email</span><input name="email" type="email" required></label><label><span>Message</span><textarea name="message" rows="5" required></textarea></label><button class="pv-btn pv-btn-primary" type="submit">Send message</button><p id="contactMsg" class="pv-form-msg" aria-live="polite"></p></form></div></div>` },
  order: { title: 'Placing an order', eyebrow: 'How it works', lead: 'From first sketch to final delivery, every order follows the same careful path.', html: `<ol class="pv-steps"><li><strong>01 · Enquire</strong><p>Send us your space, dimensions, and inspiration. We respond within one working day.</p></li><li><strong>02 · Design & quote</strong><p>We propose pieces, materials, and finishes with a detailed quotation.</p></li><li><strong>03 · Production</strong><p>Made to order, with careful quality control at every stage.</p></li><li><strong>04 · Delivery</strong><p>Careful packing and installation guidance; delivery confirmed in your quotation.</p></li></ol>` },
  shipping: { title: 'Shipping & Returns', eyebrow: 'Customer experience', lead: 'Clear terms for delivery and the rare occasion something needs to come back.', html: `<h2>Delivery</h2><p>Lead time varies by piece and customization. Delivery scope, timing and cost are confirmed in your quotation.</p><h2>Returns</h2><p>Because each piece is made to order, standard items are not returnable. If anything arrives damaged, contact us with photos and we will help.</p>` },
  care: { title: 'Assembly & Care', eyebrow: 'Customer experience', lead: 'Simple care keeps a YIFAN piece improving with living.', html: `<h2>Assembly</h2><p>Most pieces arrive fully assembled. Larger items require minimal assembly with the included hardware.</p><h2>Care</h2><p>Dust with a soft, dry cloth. Avoid direct sunlight and standing water. Condition leather periodically.</p>` },
  guarantee: { title: 'Quality & Care', eyebrow: 'Customer experience', lead: 'How we build and care for a YIFAN piece.', html: `<p>Every piece is made to order with attention to joinery, finish and material. We are glad to advise on care and repair for normal use — contact us about your piece and we will help.</p>` },
  financing: { title: 'Project Enquiry', eyebrow: 'Customer experience', lead: 'Tell us about a whole-home project.', html: `<p>For whole-home projects, contact us with your scope, timeline and priorities. We will respond with a tailored proposal.</p>` },
  payment: { title: 'Payment', eyebrow: 'Customer experience', lead: 'Payment terms for made-to-order work.', html: `<p>Payment terms are confirmed in your quotation and agreed before production begins. No payment is taken on this website.</p>` },
  faq: { title: 'Frequently asked questions', eyebrow: 'Customer experience', lead: 'Short answers to the questions we hear most.', html: `<div class="pv-faq"><div><h3>Do you manufacture everything yourselves?</h3><p>We design every piece and produce to order in Foshan. Ask us about any piece and we will share its materials and construction.</p></div><div><h3>What is the lead time?</h3><p>Lead time varies by piece and customization. We confirm it in your quotation, along with delivery.</p></div><div><h3>Can I customize dimensions, materials, and finishes?</h3><p>Yes. Every piece can be tailored. Send us your requirements.</p></div><div><h3>Do you take on projects outside China?</h3><p>Yes. We can discuss projects outside China; delivery scope and timing are confirmed in your quotation.</p></div></div>` },
  privacy: { title: 'Privacy Policy', eyebrow: 'Legal', lead: 'How this site handles your data.', html: `<p>Cart contents, account details, inquiries and newsletter sign-ups are stored in your browser only. Nothing is sent to a server; please use WhatsApp for a direct quotation request. No advertising or tracking scripts are loaded.</p><p>Your cookie consent choice is stored locally. You can change it at any time by clearing this site's browser data.</p>` },
  terms: { title: 'Terms & Conditions', eyebrow: 'Legal', lead: 'Terms for made-to-order furniture.', html: `<p>Prices shown are indicative. Every order is confirmed by a written quotation covering customization and shipping. No payment is taken on this website.</p>` }
};

export function renderJournal() {
  const body = page(`<div class="pv-page journal-page"><header class="pv-head"><p class="pv-eyebrow">Journal</p><h1>Notes from the workshop</h1><p class="pv-lede">Product news, material studies, and letters from the studio.</p></header>
    <div class="pv-journal-list">${ARTICLES.map(a => `<a class="pv-article-card" href="#/journal/${a.slug}"><div class="pv-article-img"><img src="${assetUrl('assets/' + a.img)}" alt="" loading="lazy"></div><div class="pv-article-body"><p class="pv-eyebrow">${a.date}</p><h2>${esc(a.title)}</h2><p>${esc(a.ex)}</p><span>Read the story →</span></div></a>`).join('')}</div></div>`);
}

export function renderArticle(params) {
  const a = ARTICLES.find(x => x.slug === params.slug);
  if (!a) { page(`<div class="pv-page coming-page"><h1>Not found</h1><a class="pv-btn pv-btn-primary" href="#/journal">All stories</a></div>`); return; }
  page(`<div class="pv-page article-page"><nav class="pv-crumb"><a href="#/">Home</a> / <a href="#/journal">Journal</a> / ${esc(a.title)}</nav>
    <header class="pv-head"><p class="pv-eyebrow">${a.date}</p><h1>${esc(a.title)}</h1></header>
    <div class="pv-article-hero"><img src="${assetUrl('assets/' + a.img)}" alt=""></div>
    <div class="pv-article-text"><p class="pv-article-lede">${esc(a.ex)}</p>${a.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    ${(FEATURED[a.slug] || []).length ? `<div class="pv-article-products">${FEATURED[a.slug].map(([cat, slug]) => {
      const p = findProduct(cat, slug);
      return p ? `<a class="pv-btn pv-btn-ghost" data-i18n-skip href="#/product/${cat}/${slug}">${esc(name(p))} · ${esc(type(p))}</a>` : '';
    }).join('')}</div>` : ''}
    <a class="pv-btn pv-btn-ghost" href="#/journal">← All stories</a></div>`);
}

export function renderAbout() {
  page(`<div class="pv-page about-page"><header class="pv-head"><p class="pv-eyebrow">Our story</p><h1>A room should be composed, not filled.</h1></header>
    <div class="pv-about-grid"><div class="pv-about-photo"><img src="${assetUrl('assets/about-keanan-bw-10.webp')}" alt="YIFAN design studio"></div>
    <div class="pv-about-text"><p>意梵国际家居 · YIFAN is a high-end minimalist and luxe custom furniture studio in Foshan. We design and make to order, controlling every step from raw material to delivery.</p>
    <p>We believe a home should ask for less: fewer objects, better chosen, quietly certain of themselves. Our work is measured in decades, not seasons.</p>
    <p class="pv-em">Taste is the discipline of leaving things out.</p>
    <div class="pv-signature"><strong>意梵国际家居 · YIFAN</strong><span>Design Studio</span></div>
    <a class="pv-btn pv-btn-primary" href="#/contact">Start a conversation</a></div></div>
    <section class="pv-stats"><div><strong>Foshan</strong><span>Based in</span></div><div><strong>41</strong><span>Product types</span></div><div><strong>901</strong><span>Pieces in catalogue</span></div><div><strong>Made to order</strong><span>Production</span></div></section></div>`);
}

const INFO_ALIASES = {
  'placing-an-order': 'order',
  'shipping-returns': 'shipping',
  'assembly-care': 'care',
  'lifetime-guarantee': 'guarantee'
};

export function renderInfo(key) {
  const d = INFO[INFO_ALIASES[key] || key] || INFO.contact;
  const body = page(`<div class="pv-page info-page"><header class="pv-head"><p class="pv-eyebrow">${esc(d.eyebrow)}</p><h1>${esc(d.title)}</h1><p class="pv-lede">${esc(d.lead)}</p></header><div class="pv-info-content">${d.html}</div></div>`);
  const form = $('#contactForm', body);
  if (form) window.dispatchEvent(new CustomEvent('pz:contact-form', { detail: { form } }));
}

export function renderComing(name) {
  const raw = String(name || 'Coming soon');
  const title = raw.charAt(0).toUpperCase() + raw.slice(1);
  page(`<div class="pv-page coming-page">
    <p class="pv-eyebrow">意梵国际家居 · YIFAN</p>
    <h1>${esc(t(title))}</h1>
    <p class="pv-lede">${esc(fmt('{title} pieces are being composed in our Foshan workshop and will arrive soon. Meanwhile, explore the full catalogue or write to us about what you are looking for.', { title: t(title) }))}</p>
    <div class="pv-cart-actions coming-links">
      <a class="pv-btn pv-btn-primary" href="#/collections">${t('Explore collections')}</a>
      <a class="pv-btn pv-btn-ghost" href="#/contact">${t('Contact us')}</a>
    </div>
  </div>`);
}
