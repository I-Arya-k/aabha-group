// =================================================================
// GALLERY.JS — gallery.php only.
// =================================================================

function renderGallery(list){
  const wrap = document.getElementById('gallery-grid'); if(!wrap) return;
  const shapes = resolveGalleryShapes(list);
  wrap.innerHTML = (list||[]).map((g, i) => {
    const photos = g.photos || [];
    const cover = g.cover || (photos[0] && photos[0].image) || '';
    const count = photos.length;
    return `
    <figure class="reveal ${galleryShapeClass(shapes[i])}">
      <a href="/pages/gallery-place.php?slug=${encodeURIComponent(g.slug || '')}">
        <img src="${esc(cover)}" alt="${esc(g.name)}" loading="lazy">
        <figcaption>${esc(g.name)}${count ? ` <span class="count">${count} photo${count===1?'':'s'}</span>` : ''}</figcaption>
      </a>
    </figure>`;
  }).join('');
}

function renderPage(c){
  renderGallery(c.gallery);
}
