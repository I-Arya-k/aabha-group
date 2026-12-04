<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Gallery | Shangri-La Globe Travels</title>
<meta name="description" content="A visual glimpse of Nepal's landscapes, temples and wildlife, from Shangri-La Globe Travels.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/gallery.css">
</head>
<body>
<?php $activeNav = 'gallery'; include '../partials/header.php'; ?>

<section class="gallery" id="gallery" style="padding-top:190px;">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">In Pictures</div>
      <h2>Nepal, As We See It</h2>
      <p>A glimpse of the landscapes, temples and wildlife our travelers wake up to.</p>
    </div>
    <div class="gallery-grid" id="gallery-grid"></div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/gallery.js"></script>
</body>
</html>
