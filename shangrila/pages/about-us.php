<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>About Us | Shangri-La Globe Travels</title>
<meta name="description" content="Shangri-La Globe Travel Services — founded 2017, part of the wider Shangri-La Group of Companies.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/about.css">
</head>
<body>
<?php $activeNav = 'about'; include '../partials/header.php'; ?>

<section class="about" id="about" style="padding-top:190px;">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-photo reveal">
        <img id="about-photo-img" src="" alt="Kathmandu Durbar Square, Nepal" loading="lazy">
        <span class="tag" id="about-photo-tag"></span>
      </div>
      <div class="about-copy reveal">
        <div class="eyebrow" id="about-eyebrow"></div>
        <h2 style="font-size:clamp(26px,3.4vw,38px); margin-bottom:20px;" id="about-heading"></h2>
        <p id="about-p1"></p>
        <p id="about-p2"></p>
        <div class="feature-list" id="about-features"></div>
        <a href="/pages/contact.php" class="btn btn-ghost" style="margin-top:26px;">Start Your Journey →</a>
      </div>
    </div>
  </div>
</section>

<section class="why" id="why">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">Why Travel With Us</div>
      <h2>Your Journey Deserves the Best</h2>
      <p>Part of the trusted Shangri-La Group — a legacy of excellence in travel, logistics, and global partnerships.</p>
    </div>
    <div class="why-grid" data-source="content"></div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/about.js"></script>
</body>
</html>
