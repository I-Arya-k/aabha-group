<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Message From Chairman | Shangri-La Globe Travels</title>
<meta name="description" content="A message from Mr. Kumar Dahal, Chairman of the Shangri-La Group of Companies.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/chairman.css">
</head>
<body>
<?php $activeNav = 'about'; include '../partials/header.php'; ?>

<section style="padding-top:190px;">
  <div class="wrap chairman-wrap" id="chairman-wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">A Word From Our Chairman</div>
      <h2>Message From Chairman</h2>
    </div>
    <div class="chairman-photo reveal">
      <img id="chairman-photo" src="" alt="Chairman" loading="lazy">
    </div>
    <p class="chairman-quote reveal" id="chairman-quote"></p>
    <div class="chairman-copy reveal" id="chairman-copy"></div>
    <div class="chairman-sign reveal">
      <strong id="chairman-name"></strong>
      <span id="chairman-title"></span>
    </div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/chairman.js"></script>
</body>
</html>
