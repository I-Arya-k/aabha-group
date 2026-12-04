// =================================================================
// GALLERY-PLACE.JS — gallery-place.php only. window.GALLERY_SLUG is
// set server-side from the ?slug= query string before this loads.
//
// Renders a uniform grid of thumbnails for one place, then drives a
// full-screen lightbox (click a thumbnail -> opens big, with
// left/right buttons and arrow-key navigation to browse the rest).
// =================================================================

let GP_PHOTOS = [];
let GP_INDEX = 0;

function renderGalleryPlace(list){
  const grid = document.getElementById('gallery-place-grid'); if(!grid) return;
  const slug = window.GALLERY_SLUG || '';
  const place = (list||[]).find(g => g.slug === slug);
  const titleEl = document.getElementById('gp-title');
  const subEl = document.getElementById('gp-sub');

  if(!place){
    if(titleEl) titleEl.textContent = 'Place not found';
    if(subEl) subEl.textContent = 'That gallery could not be found. Head back to the main gallery to pick another destination.';
    grid.innerHTML = '';
    return;
  }

  if(titleEl) titleEl.textContent = place.name;
  if(subEl) subEl.textContent = `${(place.photos||[]).length} photo${(place.photos||[]).length===1?'':'s'} from ${place.name}.`;
  document.title = `${place.name} Gallery | Shangri-La Globe Travels`;

  GP_PHOTOS = place.photos || [];

  grid.innerHTML = GP_PHOTOS.map((p, i) => `
    <figure class="reveal" data-index="${i}">
      <div class="thumb-frame"><img src="${esc(p.image)}" alt="${esc(p.caption || place.name)}" loading="lazy"></div>
      <figcaption>${esc(p.caption || place.name)}</figcaption>
    </figure>`).join('');

  grid.querySelectorAll('figure').forEach(fig => {
    fig.addEventListener('click', () => openLightbox(parseInt(fig.dataset.index, 10)));
  });
}

function openLightbox(index){
  if(!GP_PHOTOS.length) return;
  GP_INDEX = index;
  const lb = document.getElementById('lightbox');
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  showLightboxPhoto();
}

function closeLightbox(){
  const lb = document.getElementById('lightbox');
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showLightboxPhoto(){
  const photo = GP_PHOTOS[GP_INDEX]; if(!photo) return;
  document.getElementById('lb-image').src = photo.image;
  document.getElementById('lb-image').alt = photo.caption || '';
  document.getElementById('lb-caption').textContent = photo.caption || '';
  document.getElementById('lb-counter').textContent = `${GP_INDEX + 1} / ${GP_PHOTOS.length}`;
  const single = GP_PHOTOS.length <= 1;
  document.getElementById('lb-prev').style.display = single ? 'none' : 'flex';
  document.getElementById('lb-next').style.display = single ? 'none' : 'flex';
}

function lightboxPrev(){ GP_INDEX = (GP_INDEX - 1 + GP_PHOTOS.length) % GP_PHOTOS.length; showLightboxPhoto(); }
function lightboxNext(){ GP_INDEX = (GP_INDEX + 1) % GP_PHOTOS.length; showLightboxPhoto(); }

document.addEventListener('DOMContentLoaded', () => {
  const lb = document.getElementById('lightbox'); if(!lb) return;
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', lightboxPrev);
  document.getElementById('lb-next').addEventListener('click', lightboxNext);
  // clicking the dark backdrop (not the image/figure itself) closes it
  lb.addEventListener('click', (e) => { if(e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if(!lb.classList.contains('is-open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') lightboxPrev();
    if(e.key === 'ArrowRight') lightboxNext();
  });
});

function renderPage(c){
  renderGalleryPlace(c.gallery);
}
