<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Contact Us | Shangri-La Globe Travels</title>
<meta name="description" content="Get in touch with Shangri-La Globe Travels — Lazimpat, Kathmandu, Nepal.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/contact.css">
</head>
<body>
<?php $activeNav = 'contact'; include '../partials/header.php'; ?>

<section id="contact" style="padding-top:190px;">
  <div class="wrap">
    <div class="sec-head reveal">
      <div class="eyebrow">Get In Touch</div>
      <h2>Let's Plan Your Dream Journey</h2>
      <p>Our travel experts are ready to craft the perfect itinerary. Reach out and let's make it happen.</p>
    </div>
    <div class="contact-grid">
      <div class="contact-info reveal" id="contact-info"></div>
      <form class="reveal" onsubmit="event.preventDefault(); this.querySelector('.btn-primary').textContent='Sent — thank you!';">
        <div class="form-row">
          <div class="field"><label>First Name *</label><input type="text" required></div>
          <div class="field"><label>Last Name *</label><input type="text" required></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Email *</label><input type="email" required></div>
          <div class="field"><label>Phone / WhatsApp</label><input type="tel"></div>
        </div>
        <div class="field">
          <label>Choose Destination</label>
          <select>
            <option>Select a destination…</option>
            <option>Everest Base Camp Trek</option>
            <option>Pokhara Valley Escape</option>
            <option>Chitwan Wildlife Safari</option>
            <option>Kathmandu Valley Cultural Tour</option>
            <option>Lumbini Pilgrimage</option>
            <option>Annapurna Circuit</option>
            <option>Upper Mustang</option>
            <option>International Tour</option>
            <option>Honeymoon Package</option>
            <option>Custom Itinerary</option>
          </select>
        </div>
        <div class="form-row">
          <div class="field"><label>Travel Date</label><input type="date"></div>
          <div class="field"><label>No. of Travelers</label><input type="number" min="1"></div>
        </div>
        <div class="field"><label>Special Requests</label><textarea rows="3"></textarea></div>
        <button class="btn btn-primary" type="submit">Send Enquiry</button>
      </form>
    </div>
    <div class="map-embed reveal">
      <iframe src="https://maps.google.com/maps?q=Lazimpat%2C%20Kathmandu%2C%20Nepal&t=m&z=14&output=embed" loading="lazy" allowfullscreen title="Shangri-La Globe Travels office location"></iframe>
    </div>
  </div>
</section>

<?php include '../partials/footer.php'; ?>
<script src="/js/contact.js"></script>
</body>
</html>
