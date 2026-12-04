// =================================================================
// PACKAGES.JS — shared by index.php AND all four tours-*.php pages.
// Renders the package cards (grid or rotating carousel), the price
// toggle, and the "View Details" modal. A page controls what shows
// by setting, BEFORE this script loads:
//   window.PKG_FILTER        = 'domestic' | 'international' | 'special'
//   window.PKG_FEATURED_ONLY = true   (home page rotation)
//   window.PKG_LIMIT         = 6      (fallback cap)
//   window.PKG_CAROUSEL      = true   (home page rotation)
// =================================================================

// Full, unfiltered package list — kept around so the details modal can look
// up a package by its stable id no matter which page/filter rendered it.
let ALL_PACKAGES = [];

// Builds the two price lines for a package in both currency orientations.
// NPR-primary: "From NPR 1,20,000" / "≈ $902 USD / person"
// USD-primary: "From $902 USD / person" / "≈ NPR 1,20,000"
function pkgPriceLines(p){
  const nprFull = String(p.priceFrom || '').trim();          // "From NPR 1,20,000"
  const nprBare = nprFull.replace(/^From\s*/i, '');           // "NPR 1,20,000"
  const usdAmt = String(p.priceUSD || '').trim();              // "$902"
  const unit = String(p.unit || '').trim();                    // "USD / person"
  const perUnit = unit.replace(/^USD\s*/i, '').trim();         // "/ person"
  return {
    npr: { main: nprFull, sub: `≈ ${usdAmt} ${unit}` },
    usd: { main: `From ${usdAmt} ${unit}`, sub: `≈ ${nprBare} ${perUnit}`.trim() }
  };
}

function getCurrency(){
  return 'USD';
}

function paintPriceEl(el){
  const cur = getCurrency();
  const main = el.dataset[cur === 'USD' ? 'mainUsd' : 'mainNpr'];
  const sub = el.dataset[cur === 'USD' ? 'subUsd' : 'subNpr'];
  const amtEl = el.querySelector('.amt-line');
  const usdEl = el.querySelector('.usd');
  if(amtEl) amtEl.textContent = main || '';
  if(usdEl) usdEl.textContent = sub || '';
}

function refreshAllPrices(){
  document.querySelectorAll('.pkg-price[data-main-npr]').forEach(paintPriceEl);
}

function ensureCurrencyToggle(){
  refreshAllPrices();
}

function renderPackages(list){
  const grid = document.getElementById('pkg-grid'); if(!grid) return;

  ALL_PACKAGES = list;

  // keep each package's index into the FULL list so the modal can find it later
  let working = list.map((p, i) => ({ ...p, __id: i }));

  if(window.PKG_FILTER){
    working = working.filter(p => p.category === window.PKG_FILTER);
  }
  if(window.PKG_FEATURED_ONLY){
    // Homepage rotation: only packages the admin has switched on for it.
    // If none are marked yet (fresh install), fall back to the first few
    // so the section is never empty.
    const featured = working.filter(p => p.featured);
    working = featured.length ? featured : working.slice(0, window.PKG_LIMIT || 6);
  } else if(window.PKG_LIMIT){
    working = working.slice(0, window.PKG_LIMIT);
  }

  if(!working.length){
    grid.innerHTML = `<p style="color:var(--muted); grid-column:1/-1; text-align:center;">More tours in this category are coming soon — get in touch and we'll build one for you.</p>`;
    return;
  }

  grid.innerHTML = working.map(p => {
    const days = (p.meta && p.meta[0]) ? p.meta[0] : '';
    const loc = String(p.badge || '').split('·').pop().trim();
    const price = pkgPriceLines(p);
    return `
    <div class="pkg-card reveal" data-category="${esc(p.category)}">
      <div class="pkg-photo ${esc(p.gradient)}">
        ${days ? `<span class="pkg-days">${esc(days)}</span>` : ''}
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : ''}
      </div>
      <div class="pkg-top">
        <span class="pkg-badge">${esc(p.badge)}</span>
        <h3>${esc(p.title)}</h3>
        ${loc ? `<div class="pkg-loc"><svg class="ic"><use href="#ic-pin"/></svg>${esc(loc)}</div>` : ''}
        <div class="pkg-meta">${p.meta.map(m => `<span>${esc(m)}</span>`).join('')}</div>
      </div>
      <div class="pkg-bottom">
        <div class="pkg-price" data-main-npr="${esc(price.npr.main)}" data-sub-npr="${esc(price.npr.sub)}" data-main-usd="${esc(price.usd.main)}" data-sub-usd="${esc(price.usd.sub)}">
          <span class="amt-line"></span><span class="usd"></span>
        </div>
        <div class="pkg-actions">
          <button type="button" class="pkg-btn-view" data-pkg-id="${p.__id}">View Details</button>
          <a class="pkg-btn-enquire" href="/pages/contact.php?tour=${encodeURIComponent(p.title)}">Enquire →</a>
        </div>
      </div>
    </div>`;
  }).join('');

  ensureCurrencyToggle();

  grid.querySelectorAll('.pkg-btn-view').forEach(btn => {
    btn.addEventListener('click', () => openPkgModal(parseInt(btn.dataset.pkgId, 10)));
  });

  if(window.PKG_CAROUSEL) initPkgCarousel(working.length);
}

// ---------------------------------------------------------------
// Rotating packages carousel (used on the home page's featured
// "Most Explored Journeys" section). Slides one card at a time,
// auto-advances, and pauses while the visitor's mouse is over it.
// Other pages (tours.php and its category filters) never set
// window.PKG_CAROUSEL, so they keep the plain full grid.
// ---------------------------------------------------------------
let pkgCarouselTimer = null;
let pkgCarouselIndex = 0;

function initPkgCarousel(count){
  const track = document.getElementById('pkg-grid');
  const carousel = document.getElementById('pkg-carousel');
  if(!track || !carousel) return;

  if(pkgCarouselTimer){ clearInterval(pkgCarouselTimer); pkgCarouselTimer = null; }
  pkgCarouselIndex = 0;

  const getVisible = () => window.innerWidth <= 600 ? 1 : (window.innerWidth <= 900 ? 2 : 3);
  const getMaxIndex = () => Math.max(0, count - getVisible());

  function updateDots(){
    const dotsWrap = document.getElementById('pkg-carousel-dots');
    if(!dotsWrap) return;
    const max = getMaxIndex();
    dotsWrap.innerHTML = '';
    if(max <= 0) return;
    for(let i = 0; i <= max; i++){
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'pkg-dot' + (i === pkgCarouselIndex ? ' active' : '');
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', () => { goTo(i); restart(); });
      dotsWrap.appendChild(d);
    }
  }

  function goTo(i){
    const max = getMaxIndex();
    pkgCarouselIndex = Math.max(0, Math.min(i, max));
    const firstCard = track.children[0];
    if(firstCard){
      const cardWidth = firstCard.getBoundingClientRect().width;
      track.style.transform = `translateX(-${pkgCarouselIndex * (cardWidth + 24)}px)`;
    }
    updateDots();
  }

  function next(){
    const max = getMaxIndex();
    goTo(pkgCarouselIndex >= max ? 0 : pkgCarouselIndex + 1);
  }
  function prev(){
    const max = getMaxIndex();
    goTo(pkgCarouselIndex <= 0 ? max : pkgCarouselIndex - 1);
  }
  function restart(){
    if(pkgCarouselTimer) clearInterval(pkgCarouselTimer);
    pkgCarouselTimer = setInterval(next, 4500);
  }

  const prevBtn = document.getElementById('pkg-carousel-prev');
  const nextBtn = document.getElementById('pkg-carousel-next');
  if(prevBtn) prevBtn.onclick = () => { prev(); restart(); };
  if(nextBtn) nextBtn.onclick = () => { next(); restart(); };

  // Only pause-on-hover for devices with a real mouse. On touchscreens a tap
  // can fire "mouseenter" without a matching "mouseleave" ever following it,
  // which would otherwise freeze the auto-rotation permanently after one tap.
  const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if(canHover){
    carousel.onmouseenter = () => { if(pkgCarouselTimer){ clearInterval(pkgCarouselTimer); pkgCarouselTimer = null; } };
    carousel.onmouseleave = restart;
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => goTo(pkgCarouselIndex), 150);
  });

  if(count <= getVisible()){
    // Nothing to rotate — just show the cards as a static row.
    updateDots();
    return;
  }

  goTo(0);
  restart();
}

// ---------------------------------------------------------------
// Package details modal
// ---------------------------------------------------------------
function ensurePkgModal(){
  if(document.getElementById('pkg-modal-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'pkg-modal-overlay';
  overlay.className = 'pkg-modal-overlay';
  overlay.innerHTML = `
    <div class="pkg-modal" role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <button type="button" class="pkg-modal-close" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="pkg-modal-scroll">
        <div class="pkg-modal-eyebrow" id="pm-eyebrow"></div>
        <h2 id="pm-title"></h2>
        <div class="pkg-modal-meta" id="pm-meta"></div>
        <div class="pkg-modal-photo"><img id="pm-photo" alt=""></div>
        <p class="pkg-modal-desc" id="pm-desc"></p>
        <div class="pkg-modal-itinerary">
          <div class="eyebrow" id="pm-itin-label">Itinerary</div>
          <div id="pm-itin-list"></div>
        </div>
        <div class="pkg-modal-inclusions" id="pm-inclusions-wrap">
          <div class="eyebrow">Inclusions</div>
          <ul id="pm-inclusions-list"></ul>
        </div>
      </div>
      <div class="pkg-modal-footer">
        <div class="pkg-price" id="pm-price"><span class="amt-line"></span><span class="usd"></span></div>
        <a class="btn btn-primary" id="pm-enquire" href="/pages/contact.php">Enquire →</a>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => { if(e.target === overlay) closePkgModal(); });
  overlay.querySelector('.pkg-modal-close').addEventListener('click', closePkgModal);
  initImageLoaders(overlay);
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closePkgModal(); });
}

function openPkgModal(id){
  const p = ALL_PACKAGES[id]; if(!p) return;
  ensurePkgModal();
  const overlay = document.getElementById('pkg-modal-overlay');

  const category = (p.category || '').toUpperCase();
  const region = p.region || String(p.badge || '').split('·').pop().trim();
  document.getElementById('pm-eyebrow').textContent = [category, region].filter(Boolean).join(' · ');
  document.getElementById('pm-title').textContent = p.title;

  const metaBits = [];
  if(p.meta && p.meta[0]) metaBits.push(`<span><svg class="ic"><use href="#ic-map"/></svg>${esc(p.meta[0])}</span>`);
  if(p.difficulty) metaBits.push(`<span><svg class="ic"><use href="#ic-compass"/></svg>${esc(p.difficulty)}</span>`);
  if(p.groupSize) metaBits.push(`<span><svg class="ic"><use href="#ic-users"/></svg>${esc(p.groupSize)}</span>`);
  document.getElementById('pm-meta').innerHTML = metaBits.join('');

  const photo = document.getElementById('pm-photo');
  if(p.image){
    photo.classList.remove('img-loaded');
    photo.src = p.image; photo.alt = p.title; photo.closest('.pkg-modal-photo').style.display = '';
  } else { photo.closest('.pkg-modal-photo').style.display = 'none'; }

  document.getElementById('pm-desc').textContent = p.description || '';

  const itinList = document.getElementById('pm-itin-list');
  const itin = p.itinerary || [];
  document.getElementById('pm-itin-label').style.display = itin.length ? '' : 'none';
  itinList.innerHTML = itin.map(d => `
    <div class="itin-row">
      <div class="itin-day">${esc(d.day)}</div>
      <div class="itin-body"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p></div>
    </div>`).join('');

  const inclusions = p.inclusions || [];
  const incWrap = document.getElementById('pm-inclusions-wrap');
  incWrap.style.display = inclusions.length ? '' : 'none';
  document.getElementById('pm-inclusions-list').innerHTML = inclusions.map(i => `<li>${esc(i)}</li>`).join('');

  const price = pkgPriceLines(p);
  const priceEl = document.getElementById('pm-price');
  priceEl.dataset.mainNpr = price.npr.main; priceEl.dataset.subNpr = price.npr.sub;
  priceEl.dataset.mainUsd = price.usd.main; priceEl.dataset.subUsd = price.usd.sub;
  paintPriceEl(priceEl);

  document.getElementById('pm-enquire').href = `/pages/contact.php?tour=${encodeURIComponent(p.title)}`;

  overlay.classList.add('open');
  document.body.classList.add('modal-open');
  overlay.querySelector('.pkg-modal-scroll').scrollTop = 0;
}

function closePkgModal(){
  const overlay = document.getElementById('pkg-modal-overlay'); if(!overlay) return;
  overlay.classList.remove('open');
  document.body.classList.remove('modal-open');
}
