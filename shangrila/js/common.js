// =================================================================
// COMMON.JS — loaded on every page (via partials/footer.php).
// Site-wide chrome and utilities: escaping, image-load shimmer,
// language switcher, Google Translate cleanup, nav/mobile menu,
// scroll-reveal, gallery card-shape helpers, and the header/footer/
// contact bits that appear on every page.
//
// After this loads, each page's own <script> tag (home.js, tours.js,
// etc.) defines a `renderPage(c)` function BEFORE this file's fetch
// of content.json resolves — so by the time the content arrives,
// renderPage is ready to fill in that page's own sections.
// =================================================================

// ---------------------------------------------------------------
// SHARED SITE SCRIPT
// Loaded on every page. Reads content.json once and only fills in
// the sections that actually exist on the current page (missing
// elements are skipped, so this file is safe to reuse everywhere).
//
// A page can narrow the tour cards it shows by setting, BEFORE this
// script loads:
//   window.PKG_FILTER   = 'domestic' | 'international' | 'special'   (optional)
//   window.PKG_LIMIT    = 6                                          (optional)
// ---------------------------------------------------------------

function esc(str){
  const d = document.createElement('div');
  d.textContent = str == null ? '' : String(str);
  return d.innerHTML;
}

// ---------------------------------------------------------------
// Loading shimmer for photos. Every <img> (except the hero
// carousel slides, which already fade in on their own) gets a
// skeleton shimmer until it finishes loading, then fades in.
// Called once for static markup and again after each dynamic
// render pass, since new <img> tags are added along the way.
// ---------------------------------------------------------------
function initImageLoaders(root){
  (root || document).querySelectorAll('img').forEach(img => {
    if(img.closest('.hero-bg') || img.dataset.imgTracked) return;
    img.dataset.imgTracked = '1';
    img.classList.add('img-lazy');
    if(img.complete && img.naturalWidth > 0){
      img.classList.add('img-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('img-loaded'));
      img.addEventListener('error', () => img.classList.add('img-loaded'));
    }
  });
}
initImageLoaders();

// ---------------------------------------------------------------
// LANGUAGE SWITCHER
// Drives the hidden Google Translate widget so the whole site
// (including content.json-driven text) can be read in German,
// French, Spanish or Chinese. The choice is stored in the same
// cookie Google's widget reads on load, so it carries across every
// page of this multi-page site, not just the current one.
// ---------------------------------------------------------------
const LANG_NAMES = { en: 'EN', de: 'DE', fr: 'FR', es: 'ES', 'zh-CN': '中文' };

function getCurrentLang(){
  const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
  return match ? match[1] : 'en';
}

function setLanguage(lang){
  const domain = location.hostname;
  // Clear any existing cookie first (host + domain variants Google may set)
  document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
  document.cookie = 'googtrans=; path=/; domain=' + domain + '; expires=Thu, 01 Jan 1970 00:00:00 UTC';
  if(lang !== 'en'){
    document.cookie = 'googtrans=/en/' + lang + '; path=/';
    document.cookie = 'googtrans=/en/' + lang + '; path=/; domain=' + domain;
  }
  location.reload();
}

function initLangSwitch(){
  const btn = document.getElementById('lang-switch-btn');
  const menu = document.getElementById('lang-switch-menu');
  const currentLabel = document.getElementById('lang-switch-current');

  if(currentLabel){
    currentLabel.textContent = LANG_NAMES[getCurrentLang()] || 'EN';
  }

  if(btn && menu){
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
    menu.addEventListener('click', (e) => e.stopPropagation());
  }

  document.querySelectorAll('.lang-option').forEach(el => {
    el.addEventListener('click', () => setLanguage(el.dataset.lang));
  });
}
initLangSwitch();

// ---------------------------------------------------------------
// Actively suppress Google's own translate banner/toolbar.
// Google injects this UI (and pushes the page down) *after* our
// stylesheet has already loaded, so a static CSS rule alone isn't
// reliable — we watch the DOM and force it closed the instant it
// appears, and keep resetting the body offset Google adds.
// ---------------------------------------------------------------
function suppressGoogleTranslateBar(){
  const hideBanner = () => {
    document.querySelectorAll('.goog-te-banner-frame, iframe.skiptranslate').forEach(el => {
      el.style.setProperty('display', 'none', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('height', '0', 'important');
    });
    document.body.style.setProperty('top', '0px', 'important');
    document.body.style.setProperty('position', 'static', 'important');
    if(document.documentElement) document.documentElement.style.setProperty('top', '0px', 'important');
  };

  hideBanner();
  const observer = new MutationObserver(hideBanner);
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  // Belt-and-braces: Google sometimes reapplies the offset on a short delay.
  setInterval(hideBanner, 500);
}
suppressGoogleTranslateBar();

function renderSite(site){
  if(!site) return;
  document.querySelectorAll('.js-logo-img').forEach(img=>{ img.src = site.logoImage || site.logoUrl; img.alt = site.brandName || site.siteName; });
  document.querySelectorAll('.js-site-name').forEach(el=> el.textContent = site.brandName || site.siteName);
  document.querySelectorAll('.js-site-tagline').forEach(el=> el.textContent = site.brandTagline || site.siteTagline);
}

function renderContact(c){
  const info = document.getElementById('contact-info');
  if(info){
    info.innerHTML = `
      <div class="item"><svg class="ic"><use href="#ic-office"/></svg><div><h4>Head Office</h4><p>${esc(c.headOffice)}</p></div></div>
      <div class="item"><svg class="ic"><use href="#ic-pin"/></svg><div><h4>Branch Office</h4><p>${esc(c.branchOffice)}</p></div></div>
      <div class="item"><svg class="ic"><use href="#ic-phone"/></svg><div><h4>Phone / WhatsApp</h4><p>${esc(c.phone1)}<br>${esc(c.phone2)}</p></div></div>
      <div class="item"><svg class="ic"><use href="#ic-mail"/></svg><div><h4>Email</h4><p>${esc(c.email)}</p></div></div>
      <div class="item"><svg class="ic"><use href="#ic-clock"/></svg><div><h4>Opening Hours</h4><p>${esc(c.hours)}</p></div></div>`;
  }

  // keep topbar + footer contact snippets in sync with the same data, on every page
  const topEmail = document.getElementById('topbar-email');
  if(topEmail){ topEmail.href = 'mailto:' + c.email; const s = topEmail.querySelector('span'); if(s) s.textContent = c.email; }
  const topPhone = document.getElementById('topbar-phone');
  if(topPhone){ topPhone.href = 'tel:' + String(c.phone1).replace(/[^+\d]/g,''); const s = topPhone.querySelector('span'); if(s) s.textContent = c.phone1; }
  const topAddr = document.getElementById('topbar-address');
  if(topAddr){ topAddr.textContent = c.headOffice; }
  const fEmail = document.getElementById('footer-email'); if(fEmail) fEmail.textContent = c.email;
  const fPhone = document.getElementById('footer-phone'); if(fPhone) fPhone.textContent = c.phone1;
  const fAddr = document.getElementById('footer-address'); if(fAddr) fAddr.textContent = c.headOffice;
}

function renderFooter(f){
  const tag = document.getElementById('footer-tagline'); if(!tag) return;
  tag.textContent = f.tagline;
  document.getElementById('footer-copyright').textContent =
    `© ${esc(f.copyrightYear)} Shangri-La Globe Travels. All rights reserved. Part of the Shangri-La Group of Companies.`;
}

function renderWhy(list){
  document.querySelectorAll('.why-grid[data-source="content"]').forEach(grid=>{
    grid.innerHTML = (list||[]).map(w => `
      <div class="why-item reveal"><svg class="ic"><use href="#ic-${esc(w.icon||'mountain')}"/></svg><div><h4>${esc(w.title)}</h4><p>${esc(w.text)}</p></div></div>`).join('');
  });
}

// Gallery landing page: one cover card per place. Clicking a place
// opens gallery-place.php?slug=... with every photo for that place.
//
// Each card is either "short" (half-width box) or "long" (full-width
// banner). By default cards follow a fixed rhythm — short, short,
// long — repeating, but the admin can override any individual card
// to short/long in the Gallery admin panel.
//
// Whatever mix results, resolveGalleryShapes() does one more pass to
// avoid an orphaned short card (a short card with no partner beside
// it — e.g. it's the last card and there's nothing after it, or the
// next card is long): an orphan short is auto-promoted to long so
// there's never a half-empty row.
function defaultCardShape(index){
  return index % 3 === 2 ? 'long' : 'short';
}
// Older data may still carry the previous, more granular shape names;
// map anything unrecognized/legacy to short or long, or fall back to
// the default pattern for that position.
const LEGACY_LONG_SHAPES = ['wide', 'landscape', 'large', 'feature', 'banner'];
const LEGACY_SHORT_SHAPES = ['petite', 'compact', 'small', 'normal', 'medium', 'tall', 'portrait'];
function normalizeCardShape(value, index){
  if(value === 'short' || value === 'long') return value;
  if(LEGACY_LONG_SHAPES.includes(value)) return 'long';
  if(LEGACY_SHORT_SHAPES.includes(value)) return 'short';
  return defaultCardShape(index);
}
function resolveGalleryShapes(list){
  const shapes = (list||[]).map((item, i) => normalizeCardShape(item && item.shape, i));
  let col = 0;
  for(let i = 0; i < shapes.length; i++){
    if(shapes[i] === 'long'){
      if(col === 1) shapes[i-1] = 'long'; // previous short had no partner — promote it too
      col = 0;
    } else {
      col = col === 0 ? 1 : 0;
    }
  }
  if(col === 1 && shapes.length) shapes[shapes.length-1] = 'long'; // trailing short with no partner
  return shapes;
}
function galleryShapeClass(resolvedShape){
  return resolvedShape === 'long' ? 'shape-banner' : 'shape-box';
}

function initInteractive(){
  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); revealObserver.unobserve(e.target);} });
  }, {threshold:0.15});
  revealEls.forEach(el=>revealObserver.observe(el));

  // stat count-up
  function formatNum(val, format){
    val = Math.round(val);
    if(format==='comma') return val.toLocaleString('en-US');
    return val;
  }
  function animateCount(el){
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const format = el.dataset.format || '';
    const duration = 1500;
    const start = performance.now();
    function tick(now){
      const p = Math.min((now-start)/duration, 1);
      const eased = 1 - Math.pow(1-p, 3);
      const val = target * eased;
      el.textContent = formatNum(val, format);
      if(p < 1){ requestAnimationFrame(tick); }
      else{ el.innerHTML = formatNum(target, format) + '<span class="suffix">' + suffix + '</span>'; }
    }
    requestAnimationFrame(tick);
  }
  const nums = document.querySelectorAll('.stat .num');
  const statBand = document.querySelector('.stat-band');
  const statObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        nums.forEach(n => animateCount(n));
        statObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.4});
  if(statBand) statObserver.observe(statBand);

  // Nav dropdowns (About / Tours): the parent label no longer links anywhere,
  // it only reveals the submenu. Hover does this on desktop already (CSS);
  // this adds click/tap + keyboard support (touch devices, accessibility).
  document.querySelectorAll('.navlinks .has-drop').forEach(drop => {
    const trigger = drop.querySelector('.nav-parent');
    if(!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = drop.classList.contains('open');
      document.querySelectorAll('.navlinks .has-drop.open').forEach(d => d.classList.remove('open'));
      if(!isOpen) drop.classList.add('open');
    });
    trigger.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        trigger.click();
      }
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.navlinks .has-drop.open').forEach(d => d.classList.remove('open'));
  });

  // Mobile hamburger menu
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileBackdrop = document.getElementById('mobile-menu-backdrop');
  const mobileClose = document.getElementById('mobile-menu-close');

  function openMobileMenu(){
    if(!mobileMenu) return;
    mobileMenu.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }
  function closeMobileMenu(){
    if(!mobileMenu) return;
    mobileMenu.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    document.querySelectorAll('.mobile-has-drop.open').forEach(d => d.classList.remove('open'));
  }
  if(navToggle && mobileMenu){
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      isOpen ? closeMobileMenu() : openMobileMenu();
    });
    mobileClose.addEventListener('click', closeMobileMenu);
    mobileBackdrop.addEventListener('click', closeMobileMenu);
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeMobileMenu(); });
    mobileMenu.querySelectorAll('.mobile-navlinks > a').forEach(a => a.addEventListener('click', closeMobileMenu));
    mobileMenu.querySelectorAll('.mobile-drop a').forEach(a => a.addEventListener('click', closeMobileMenu));
    mobileMenu.querySelectorAll('.mobile-nav-parent').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const drop = trigger.closest('.mobile-has-drop');
        const isOpen = drop.classList.contains('open');
        document.querySelectorAll('.mobile-has-drop.open').forEach(d => d.classList.remove('open'));
        if(!isOpen) drop.classList.add('open');
      });
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if(e.matches) closeMobileMenu(); });
  }
}

// ---------------------------------------------------------------
// Load content.json (cache-busted so admin-panel updates always
// show) and render. renderSite/renderFooter/renderContact/renderWhy
// run on every page; renderPage() is page-specific and defined by
// whichever page.js loaded before this fetch resolves.
// ---------------------------------------------------------------
fetch('/data/content.json?t=' + Date.now())
  .then(res => {
    if(!res.ok) throw new Error('content.json not found');
    return res.json();
  })
  .then(c => {
    renderSite(c.site);
    renderFooter(c.footer);
    renderContact(c.contact);
    renderWhy(c.why);
    if(typeof renderPage === 'function') renderPage(c);
    initImageLoaders();
    initInteractive();
  })
  .catch(err => {
    console.error('Could not load content.json:', err);
    document.body.insertAdjacentHTML('afterbegin',
      '<div style="background:#B23A3A;color:#fff;text-align:center;padding:12px;font-family:sans-serif;position:relative;z-index:200;">' +
      'Could not load content.json — make sure it is in the /data folder.</div>');
  });
