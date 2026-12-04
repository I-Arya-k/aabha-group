<?php
include_once __DIR__ . '/data.php';
$activeNav = isset($activeNav) ? $activeNav : '';
function navClass($name, $active){ return $name === $active ? 'active' : ''; }
?>
<svg width="0" height="0" style="position:absolute">
<symbol id="ic-mountain" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 20L9 7l4 6 2-3 7 10H2z"/><circle cx="18" cy="6" r="2"/></symbol>
<symbol id="ic-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/></symbol>
<symbol id="ic-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20c8 0 15-7 15-16C10 4 4 11 4 20z"/><path d="M4 20c3-6 7-9 12-12"/></symbol>
<symbol id="ic-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15 9l-2 6-6 2 2-6 6-2z"/></symbol>
<symbol id="ic-plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13l7-1 4-8 2 1-2 7 6 2v2l-6-1-2 5 2 1-1 2-4-3-4 1-1-2 3-2-6-4 1-2 4 1z"/></symbol>
<symbol id="ic-hotel" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21V6l6-3v18M3 21h18M9 21V9h9v12M12 6h.01M12 9h.01M12 12h.01"/></symbol>
<symbol id="ic-van" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 16V8h11l4 4v4M3 16h1a2 2 0 004 0h7a2 2 0 004 0h1M3 16v-3h13"/></symbol>
<symbol id="ic-map" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4l6 2 6-2v16l-6 2-6-2-6 2V6l6-2z"/><path d="M9 4v16M15 6v16"/></symbol>
<symbol id="ic-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.3"/></symbol>
<symbol id="ic-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h4l2 5-2.5 1.5a12 12 0 006 6L15 14l5 2v4a2 2 0 01-2 2C9 22 2 15 2 6a2 2 0 012-2z"/></symbol>
<symbol id="ic-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
<symbol id="ic-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></symbol>
<symbol id="ic-office" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 21V4l8-1v18M4 21h16M12 3l8 2v16M8 8h.01M8 12h.01M8 16h.01M16 8h.01M16 12h.01M16 16h.01"/></symbol>
<symbol id="ic-star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 6.9L12 17.3 5.7 20.8l1.7-6.9L2 9.2l7.1-.6L12 2z"/></symbol>
<symbol id="ic-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="8.5" r="2.6"/><path d="M15.5 14.3c2.6.4 4.5 2.4 4.5 5.2"/></symbol>
<symbol id="ic-price" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 8v8M9 10h4.5a1.8 1.8 0 010 3.6H9"/></symbol>
<symbol id="ic-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.5l4.5 4.5L19 7"/></symbol>
<symbol id="ic-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13v-1.5c0-.8.4-1.5 1-1.5z"/></symbol>
<symbol id="ic-ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></symbol>
<symbol id="ic-yt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M10.5 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none"/></symbol>
</svg>

<header>
  <div class="topbar">
    <div class="topbar-inner wrap">
      <div class="topbar-info">
        <a href="mailto:<?php sc_e('contact.email'); ?>" id="topbar-email"><svg class="ic"><use href="#ic-mail"/></svg><span class="hide-sm"><?php sc_e('contact.email'); ?></span></a>
        <a href="tel:<?php echo preg_replace('/[^+\d]/', '', (string) sc('contact.phone1')); ?>" id="topbar-phone"><svg class="ic"><use href="#ic-phone"/></svg><span><?php sc_e('contact.phone1'); ?></span></a>
        <a href="/pages/contact.php" class="hide-sm"><svg class="ic"><use href="#ic-pin"/></svg><span id="topbar-address"><?php sc_e('contact.headOffice'); ?></span></a>
      </div>
      <div class="topbar-social">
        <a href="<?php sc_e('site.facebookUrl', '#'); ?>" aria-label="Facebook"><svg class="ic"><use href="#ic-fb"/></svg></a>
        <a href="<?php sc_e('site.instagramUrl', '#'); ?>" aria-label="Instagram"><svg class="ic"><use href="#ic-ig"/></svg></a>
        <a href="<?php sc_e('site.youtubeUrl', '#'); ?>" aria-label="YouTube"><svg class="ic"><use href="#ic-yt"/></svg></a>

        <!-- LANGUAGE SWITCHER -->
        <div class="lang-switch" id="lang-switch">
          <button type="button" class="lang-switch-btn" id="lang-switch-btn" aria-haspopup="true" aria-expanded="false">
            <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.6 3.8 5.9 3.8 9s-1.4 6.4-3.8 9c-2.4-2.6-3.8-5.9-3.8-9s1.4-6.4 3.8-9z"/></svg>
            <span class="lang-switch-current" id="lang-switch-current">EN</span>
            <svg class="chev" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="lang-switch-menu" id="lang-switch-menu" role="menu">
            <button type="button" class="lang-option" data-lang="en" role="menuitem"><span class="flag">🇬🇧</span> English</button>
            <button type="button" class="lang-option" data-lang="de" role="menuitem"><span class="flag">🇩🇪</span> Deutsch</button>
            <button type="button" class="lang-option" data-lang="fr" role="menuitem"><span class="flag">🇫🇷</span> Français</button>
            <button type="button" class="lang-option" data-lang="es" role="menuitem"><span class="flag">🇪🇸</span> Español</button>
            <button type="button" class="lang-option" data-lang="zh-CN" role="menuitem"><span class="flag">🇨🇳</span> 中文</button>
          </div>
        </div>
        <!-- Hidden host for the Google Translate widget that powers the switcher above -->
        <div id="google_translate_element" class="goog-hidden-host"></div>
      </div>
    </div>
  </div>
  <div class="nav-main">
    <div class="nav wrap">
      <a class="logo" href="/index.php">
        <img src="<?php sc_e('site.logoImage'); ?>" alt="<?php sc_e('site.brandName'); ?> logo" class="logo-img">
        <span><?php sc_e('site.brandName', 'Shangri-La Globe Travels'); ?><span class="sub"><?php sc_e('site.brandTagline', "Nepal's Travel Experts"); ?></span></span>
      </a>
      <nav class="navlinks">
        <a href="/index.php" class="<?php echo navClass('home',$activeNav); ?>">Home</a>
        <a href="/pages/tours.php" class="<?php echo navClass('tours',$activeNav); ?>">Tours</a>
        <a href="/pages/tours-domestic.php" class="<?php echo navClass('inbound',$activeNav); ?>">Inbound</a>
        <a href="/pages/tours-international.php" class="<?php echo navClass('outbound',$activeNav); ?>">Outbound</a>
        <a href="/pages/tours-special.php" class="<?php echo navClass('special',$activeNav); ?>">Special</a>
        <a href="/pages/gallery.php" class="<?php echo navClass('gallery',$activeNav); ?>">Gallery</a>
      </nav>
      <div class="nav-cta">
        <a href="/pages/contact.php" class="btn btn-primary">Plan Your Trip</a>
      </div>
      <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <!-- MOBILE MENU -->
  <div class="mobile-menu-backdrop" id="mobile-menu-backdrop"></div>
  <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
    <div class="mobile-menu-head">
      <a class="logo" href="/index.php">
        <img src="<?php sc_e('site.logoImage'); ?>" alt="<?php sc_e('site.brandName'); ?> logo" class="logo-img">
        <span><?php sc_e('site.brandName', 'Shangri-La Globe Travels'); ?><span class="sub"><?php sc_e('site.brandTagline', "Nepal's Travel Experts"); ?></span></span>
      </a>
      <button type="button" class="mobile-menu-close" id="mobile-menu-close" aria-label="Close menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
    </div>
    <nav class="mobile-navlinks">
      <a href="/index.php" class="<?php echo navClass('home',$activeNav); ?>">Home</a>
      <a href="/pages/tours.php" class="<?php echo navClass('tours',$activeNav); ?>">Tours</a>
      <a href="/pages/tours-domestic.php" class="<?php echo navClass('inbound',$activeNav); ?>">Inbound</a>
      <a href="/pages/tours-international.php" class="<?php echo navClass('outbound',$activeNav); ?>">Outbound</a>
      <a href="/pages/tours-special.php" class="<?php echo navClass('special',$activeNav); ?>">Special</a>
      <a href="/pages/gallery.php" class="<?php echo navClass('gallery',$activeNav); ?>">Gallery</a>
      <a href="/pages/contact.php" class="<?php echo navClass('contact',$activeNav); ?>">Contact</a>
    </nav>
    <div class="mobile-menu-foot">
      <a href="/pages/contact.php" class="btn btn-primary" style="width:100%; justify-content:center;">Plan Your Trip</a>
      <div class="mobile-menu-social">
        <a href="<?php sc_e('site.facebookUrl', '#'); ?>" aria-label="Facebook"><svg class="ic"><use href="#ic-fb"/></svg></a>
        <a href="<?php sc_e('site.instagramUrl', '#'); ?>" aria-label="Instagram"><svg class="ic"><use href="#ic-ig"/></svg></a>
        <a href="<?php sc_e('site.youtubeUrl', '#'); ?>" aria-label="YouTube"><svg class="ic"><use href="#ic-yt"/></svg></a>
      </div>
      <div class="lang-switch lang-switch-mobile" id="lang-switch-mobile-wrap">
        <div class="lang-switch-mobile-label">Language</div>
        <div class="lang-switch-mobile-options">
          <button type="button" class="lang-option" data-lang="en"><span class="flag">🇬🇧</span> EN</button>
          <button type="button" class="lang-option" data-lang="de"><span class="flag">🇩🇪</span> DE</button>
          <button type="button" class="lang-option" data-lang="fr"><span class="flag">🇫🇷</span> FR</button>
          <button type="button" class="lang-option" data-lang="es"><span class="flag">🇪🇸</span> ES</button>
          <button type="button" class="lang-option" data-lang="zh-CN"><span class="flag">🇨🇳</span> 中文</button>
        </div>
      </div>
    </div>
  </div>
</header>

<!-- Google Translate: powers the language switcher in the topbar/mobile menu above -->
<script type="text/javascript">
  function googleTranslateElementInit(){
    new google.translate.TranslateElement(
      { pageLanguage: 'en', includedLanguages: 'en,de,fr,es,zh-CN', autoDisplay: false },
      'google_translate_element'
    );
  }
</script>
<script type="text/javascript" src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
