// =================================================================
// ABOUT.JS — about-us.php only.
// =================================================================

function renderAbout(a){
  const img = document.getElementById('about-photo-img'); if(!img) return;
  img.src = a.photo;
  document.getElementById('about-photo-tag').textContent = a.photoTag;
  document.getElementById('about-eyebrow').textContent = a.eyebrow;
  document.getElementById('about-heading').textContent = a.heading;
  document.getElementById('about-p1').textContent = a.paragraph1;
  document.getElementById('about-p2').textContent = a.paragraph2;
}

function renderAboutFeatures(list){
  const el = document.getElementById('about-features'); if(!el) return;
  el.innerHTML = (list||[]).map(f => `
    <div class="feature"><svg class="ic"><use href="#ic-${esc(f.icon||'compass')}"/></svg><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div>`).join('');
}

function renderPage(c){
  renderAbout(c.about);
  renderAboutFeatures(c.aboutFeatures);
}
