<?php $gallerySlug = isset($_GET['slug']) ? $_GET['slug'] : ''; ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Gallery | Shangri-La Globe Travels</title>
<meta name="description" content="Browse every photo from this destination, from Shangri-La Globe Travels.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/gallery.css">
<script>window.GALLERY_SLUG = <?php echo json_encode($gallerySlug); ?>;</script>
</head>
<body>
<?php $activeNav = 'gallery'; include '../partials/header.php'; ?>

<section class="gallery" id="gallery-place" style="padding-top:190px;">
  <div class="wrap">
    <a href="/pages/gallery.php" class="gp-back reveal">&larr; Back to Gallery</a>
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">In Pictures</div>
      <h2 id="gp-title">Loading&hellip;</h2>
      <p id="gp-sub"></p>
    </div>
    <div class="gallery-place-grid" id="gallery-place-grid"></div>
  </div>
</section>

<!-- Lightbox: opens when a thumbnail is clicked (see js/gallery-place.js) -->
<div class="lightbox" id="lightbox" aria-hidden="true">
  <button class="lb-close" id="lb-close" aria-label="Close">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
  </button>
  <button class="lb-nav lb-prev" id="lb-prev" aria-label="Previous photo">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
  </button>
  <figure class="lb-figure">
    <img id="lb-image" src="" alt="">
    <figcaption id="lb-caption"></figcaption>
  </figure>
  <button class="lb-nav lb-next" id="lb-next" aria-label="Next photo">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
  </button>
  <div class="lb-counter" id="lb-counter"></div>
</div>

<?php include '../partials/footer.php'; ?>
<script src="/js/gallery-place.js"></script>
</body>
</html>
