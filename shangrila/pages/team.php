<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Our Team | Shangri-La Globe Travels</title>
<meta name="description" content="Meet the people behind every Shangri-La Globe Travels journey.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/team.css">
</head>
<body>
<?php $activeNav = 'team'; include '../partials/header.php'; ?>

<section id="team" style="padding-top:190px;">
  <div class="wrap">
    <div class="sec-head center reveal">
      <div class="eyebrow" style="justify-content:center">Leadership</div>
      <h2>Meet the Visionaries</h2>
      <p>The people behind every extraordinary journey we create.</p>
    </div>
    <div class="team-grid" id="team-grid"></div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/team.js"></script>
</body>
</html>
