// =================================================================
// TEAM.JS — team.php only.
// =================================================================

function renderTeam(list){
  const grid = document.getElementById('team-grid'); if(!grid) return;
  grid.innerHTML = list.map(t => {
    const photo = t.photo
      ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" class="team-photo">`
      : `<div class="avatar">${esc(t.initials)}</div>`;
    return `
    <div class="team-card reveal">
      <div class="team-card-inner">
        <div class="team-face team-front">
          ${photo}
          <h4>${esc(t.name)}</h4>
          <div class="role">${esc(t.role)}</div>
        </div>
        <div class="team-face team-back">
          <svg class="quote-mark" viewBox="0 0 24 24" fill="currentColor"><path d="M7.17 6C4.87 6 3 7.87 3 10.17c0 2.13 1.6 3.9 3.66 4.14-.35 1.4-1.4 2.55-2.94 3.1l.55 1.4c2.9-.85 4.9-3.15 4.9-6.5V10.17C9.17 7.87 9.47 6 7.17 6zm10 0c-2.3 0-4.17 1.87-4.17 4.17 0 2.13 1.6 3.9 3.66 4.14-.35 1.4-1.4 2.55-2.94 3.1l.55 1.4c2.9-.85 4.9-3.15 4.9-6.5V10.17C19.17 7.87 19.47 6 17.17 6z"/></svg>
          <p class="quote">${esc(t.quote)}</p>
          <div class="team-back-name">${esc(t.name)}</div>
          <div class="role">${esc(t.role)}</div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderPage(c){
  renderTeam(c.team);
}
