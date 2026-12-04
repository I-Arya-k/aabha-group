<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Shangri-La Globe Travels | Nepal's Travel Experts</title>
<meta name="description" content="Best trekking & tour agency in Kathmandu, Nepal. Everest Base Camp, Annapurna, Chitwan, Lumbini and beyond — since 2017.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/packages.css">
<link rel="stylesheet" href="/css/home.css">
<script>window.PKG_FEATURED_ONLY = true; window.PKG_CAROUSEL = true;</script>
</head>
<body>
<?php $activeNav = 'home'; include 'partials/header.php'; ?>

<!-- HERO -->
<section class="hero" id="home">
  <div class="hero-bg" id="hero-bg"></div>
  <div class="hero-inner">
    <div class="eyebrow" id="hero-eyebrow"></div>
    <h1 id="hero-title"></h1>
    <p class="lead" id="hero-lead"></p>
    <div class="highlight-strip" id="highlight-strip"></div>
    <div class="stat-band hero-stat-band">
      <div class="stat-row" id="stat-row"></div>
    </div>
  </div>
</section>

<!-- WHY CHOOSE US -->
<section class="why" id="why">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">Why Travel With Us</div>
      <h2>Shangri-La Globe Travels</h2>
      <p>Part of the trusted Shangri-La Group — a legacy of excellence in travel, logistics, and global partnerships.</p>
    </div>
    <div class="why-grid" data-source="content"></div>
  </div>
</section>

<!-- FEATURED TOURS -->
<section id="packages">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">Most Popular Tours</div>
      <h2>Most Explored Journeys</h2>
      <p>We have a unique way of meeting your adventurous expectations!</p>
    </div>
    <div class="pkg-carousel reveal" id="pkg-carousel">
      <button type="button" class="pkg-car-btn prev" id="pkg-carousel-prev" aria-label="Previous tours">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div class="pkg-track-wrap">
        <div class="pkg-grid is-carousel" id="pkg-grid"></div>
      </div>
      <button type="button" class="pkg-car-btn next" id="pkg-carousel-next" aria-label="Next tours">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
    <div class="pkg-carousel-dots" id="pkg-carousel-dots"></div>
    <div style="text-align:center; margin-top:44px;" class="reveal">
      <a href="/pages/tours.php" class="btn btn-ghost">View All Tours →</a>
    </div>
  </div>
</section>

<!-- PROCESS -->
<section class="process" id="process">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center" id="process-eyebrow"></div>
      <h2 id="process-heading"></h2>
      <p id="process-text"></p>
    </div>
    <div class="process-grid" id="process-grid"></div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="testi" id="testimonials">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">Traveler Stories</div>
      <h2>Words That Inspire</h2>
    </div>
    <div class="testi-grid" id="testi-grid"></div>
  </div>
</section>

<!-- CTA / TAKE A TOUR -->
<section class="cta" id="cta">
  <div class="wrap">
    <div class="cta-grid">
      <div class="cta-copy reveal">
        <div class="eyebrow" id="cta-eyebrow"></div>
        <h2 id="cta-heading"></h2>
        <p id="cta-text"></p>
        <ul class="cta-list" id="cta-list"></ul>
        <a href="/pages/contact.php" class="btn btn-primary">Plan Your Trip →</a>
      </div>
      <div class="cta-photos reveal">
        <div class="ph tall"><img id="cta-photo1" src="" alt="Nepal landscape" loading="lazy"></div>
        <div class="ph short" style="margin-top:34px;"><img id="cta-photo2" src="" alt="Nepal landscape" loading="lazy"></div>
      </div>
    </div>
  </div>
</section>

<?php include 'partials/footer.php'; ?>
<script src="/js/packages.js"></script>
<script src="/js/home.js"></script>
</body>
</html>
