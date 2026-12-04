// =================================================================
// SERVICES.JS — services.php only.
// =================================================================

function renderServices(list){
  const grid = document.getElementById('svc-grid'); if(!grid) return;
  grid.innerHTML = (list||[]).map(s => `
    <div class="svc reveal"><svg class="ic"><use href="#ic-${esc(s.icon||'map')}"/></svg><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('');
}

function renderPage(c){
  renderServices(c.services);
}
