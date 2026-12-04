// =================================================================
// HOME.JS — index.php only. Hero video, stat counters, highlight
// strip, process steps, testimonials, CTA band, and kicking off the
// packages carousel (renderPackages lives in packages.js, loaded
// just before this file).
// =================================================================

// Renders the hero's looping muted background video. There's no photo
// fallback by design — if the video URL is missing, invalid, or blocked
// (e.g. "reduce motion" is on), the hero background is just left as the
// plain brand-colored background set in CSS.
function renderHero(c){
  const bg = document.getElementById('hero-bg'); if(!bg) return;
  bg.innerHTML = '';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const videoUrl = (c.hero.videoUrl || '').trim();

  if(videoUrl && !prefersReducedMotion){
    const video = document.createElement('video');
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');

    const source = document.createElement('source');
    source.src = videoUrl;
    video.appendChild(source);
    bg.appendChild(video);

    video.play().catch(() => {}); // autoplay can be rejected on some mobile browsers; the plain background still shows
  }

  document.getElementById('hero-eyebrow').textContent = c.hero.eyebrow;
  document.getElementById('hero-title').innerHTML =
    esc(c.hero.titleLine1) + ' <em>' + esc(c.hero.titleEmphasis) + '</em> ' + esc(c.hero.titleLine2);
  document.getElementById('hero-lead').textContent = c.hero.lead;
}

function renderStats(stats){
  const row = document.getElementById('stat-row'); if(!row) return;
  row.innerHTML = stats.map(s => `
    <div class="stat">
      <div class="num" data-target="${s.target}" data-suffix="${esc(s.suffix)}" data-format="${esc(s.format)}">0</div>
      <div class="label">${esc(s.label)}</div>
    </div>`).join('');
}

function renderHighlightStrip(list){
  const el = document.getElementById('highlight-strip'); if(!el) return;
  el.innerHTML = (list||[]).map(h => `
    <div class="highlight-item"><svg class="ic"><use href="#ic-${esc(h.icon||'map')}"/></svg><div><h5>${esc(h.title)}</h5><p>${esc(h.text)}</p></div></div>`).join('');
}

function renderProcess(p){
  if(!p) return;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('process-eyebrow', p.eyebrow);
  set('process-heading', p.heading);
  set('process-text', p.text);
  const grid = document.getElementById('process-grid'); if(!grid) return;
  grid.innerHTML = (p.steps||[]).map((s,i) => `
    <div class="process-step reveal">
      <div class="process-num">${String(i+1).padStart(2,'0')}</div>
      <h4>${esc(s.title)}</h4>
      <p>${esc(s.text)}</p>
    </div>`).join('');
}

function renderCta(c){
  const sec = document.getElementById('cta'); if(!sec || !c) return;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('cta-eyebrow', c.eyebrow);
  set('cta-heading', c.heading);
  set('cta-text', c.text);
  const list = document.getElementById('cta-list');
  if(list) list.innerHTML = (c.bullets||[]).map(b => `<li><svg class="ic"><use href="#ic-check"/></svg>${esc(b)}</li>`).join('');
  const p1 = document.getElementById('cta-photo1'); if(p1) p1.src = c.photo1;
  const p2 = document.getElementById('cta-photo2'); if(p2) p2.src = c.photo2;
}

function renderTestimonials(list){
  const grid = document.getElementById('testi-grid'); if(!grid) return;
  grid.innerHTML = list.map(t => `
    <div class="testi-card reveal">
      <div class="stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
      <p>${esc(t.text)}</p>
      <div class="testi-who">
        <div class="mini-avatar">${esc(t.initial)}</div>
        <div><div class="name">${esc(t.name)}</div><div class="trip">${esc(t.trip)}</div></div>
      </div>
    </div>`).join('');
}

function renderPage(c){
  renderHero(c);
  renderStats(c.stats);
  renderHighlightStrip(c.highlightStrip);
  renderProcess(c.process);
  renderCta(c.cta);
  renderTestimonials(c.testimonials);
  renderPackages(c.packages);
}
