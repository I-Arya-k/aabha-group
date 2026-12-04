// =================================================================
// TOURS.JS — tours.php, tours-domestic.php, tours-international.php,
// tours-special.php. Loaded together with packages.js (which does
// the actual card rendering) — this just fills in the intro copy
// above the chips and kicks off renderPackages for this page.
// =================================================================

function renderToursIntro(pages){
  const box = document.getElementById('tours-intro'); if(!box || !pages) return;
  const key = box.dataset.page;
  const data = pages[key]; if(!data) return;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('ti-eyebrow', data.eyebrow);
  set('ti-heading', data.heading);
  set('ti-text', data.text);
}

function renderPage(c){
  renderToursIntro(c.toursPages);
  renderPackages(c.packages);
}
