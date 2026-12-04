<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>International Tours | Shangri-La Globe Travels</title>
<meta name="description" content="Curated international getaways and honeymoon packages, arranged end-to-end.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/packages.css">
<link rel="stylesheet" href="/css/tours.css">
<script>window.PKG_FILTER = 'international';</script>
</head>
<body>
<?php $activeNav = 'outbound'; include '../partials/header.php'; ?>

<section style="padding-top:190px;">
  <div class="wrap">
    <div class="sec-head center reveal" id="tours-intro" data-page="international">
      <div class="eyebrow" style="justify-content:center" id="ti-eyebrow"></div>
      <h2 id="ti-heading"></h2>
      <p id="ti-text"></p>
    </div>
    <div class="tour-tabs reveal">
      <a href="/pages/tours.php" class="chip">All Tours</a>
      <a href="/pages/tours-domestic.php" class="chip">Domestic Tours</a>
      <a href="/pages/tours-international.php" class="chip active">International Tours</a>
      <a href="/pages/tours-special.php" class="chip">Special Packages</a>
    </div>
  </div>
</section>

<section id="packages" style="padding-top:0;">
  <div class="wrap">
    <div class="pkg-grid" id="pkg-grid"></div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/packages.js"></script>
<script src="/js/tours.js"></script>
</body>
</html>
