<?php include_once __DIR__ . '/data.php'; ?>
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="logo" style="margin-bottom:14px;">
          <img src="<?php sc_e('site.logoImage'); ?>" alt="<?php sc_e('site.brandName'); ?> logo" style="width:34px;height:34px;border-radius:9px;object-fit:cover;">
          <span style="font-size:16px;"><?php sc_e('site.brandName', 'Shangri-La Globe Travels'); ?></span>
        </div>
        <p style="color:#B9CFC5; font-size:13.5px; max-width:280px;" id="footer-tagline"><?php sc_e('footer.tagline'); ?></p>
        <div class="foot-social">
          <a href="<?php sc_e('site.facebookUrl', '#'); ?>" aria-label="Facebook"><svg class="ic"><use href="#ic-fb"/></svg></a>
          <a href="<?php sc_e('site.instagramUrl', '#'); ?>" aria-label="Instagram"><svg class="ic"><use href="#ic-ig"/></svg></a>
          <a href="<?php sc_e('site.youtubeUrl', '#'); ?>" aria-label="YouTube"><svg class="ic"><use href="#ic-yt"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Tours</h4>
        <a href="/pages/tours-domestic.php">Domestic Tours</a>
        <a href="/pages/tours-international.php">International Tours</a>
        <a href="/pages/tours-special.php">Special Packages</a>
      </div>
      <div>
        <h4>Explore</h4>
        <a href="/pages/gallery.php">Gallery</a>
      </div>
      <div>
        <h4>Company</h4>
        <a href="/pages/about-us.php">About Us</a>
        <a href="/pages/message-from-chairman.php">Message From Chairman</a>
        <a href="/pages/services.php">Services</a>
        <a href="/pages/team.php">Our Team</a>
        <a href="/pages/contact.php">Contact</a>
      </div>
      <div>
        <h4>Contact Info</h4>
        <p class="info-line"><svg class="ic"><use href="#ic-pin"/></svg><span id="footer-address"><?php sc_e('contact.headOffice'); ?></span></p>
        <p class="info-line"><svg class="ic"><use href="#ic-phone"/></svg><span id="footer-phone"><?php sc_e('contact.phone1'); ?></span></p>
        <p class="info-line"><svg class="ic"><use href="#ic-mail"/></svg><span id="footer-email"><?php sc_e('contact.email'); ?></span></p>
      </div>
    </div>
    <div class="foot-partner">
      <span class="foot-partner-icon" aria-hidden="true">🤝</span>
      <div class="foot-partner-body">
        <h5>Official Partner</h5>
        <p>Shangri-La International Freight (SIFL Nepal) — DSV Affiliate</p>
        <a href="https://sflnepal.com/" target="_blank" rel="noopener">Visit Website →</a>
      </div>
    </div>
    <div class="foot-bottom">
      <span id="footer-copyright">© <?php sc_e('footer.copyrightYear', '2026'); ?> <?php sc_e('site.brandName', 'Shangri-La Globe Travels'); ?>. All rights reserved. Part of the Shangri-La Group of Companies.</span>
      <div class="foot-payments"><span>VISA</span><span>Mastercard</span><span>PayPal</span><span>Skrill</span></div>
    </div>
  </div>
</footer>
<script src="/js/common.js"></script>
