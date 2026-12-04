// =================================================================
// CHAIRMAN.JS — message-from-chairman.php only.
// =================================================================

function renderChairman(c){
  const wrap = document.getElementById('chairman-wrap'); if(!wrap || !c) return;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  const photo = document.getElementById('chairman-photo'); if(photo) photo.src = c.photo;
  set('chairman-quote', c.quote);
  const copy = document.getElementById('chairman-copy');
  if(copy) copy.innerHTML = (c.paragraphs||[]).map(p => `<p>${esc(p)}</p>`).join('');
  set('chairman-name', c.name);
  set('chairman-title', c.title);
}

function renderPage(c){
  renderChairman(c.chairman);
}
