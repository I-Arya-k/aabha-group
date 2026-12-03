/* ==========================================================
   common.js — Aabha Group Pvt. Ltd.
   Executive Corporate Architecture & Unified UI Components
   ========================================================== */
(function () {
  'use strict';

  var root = document.body.getAttribute('data-root') || '';
  var currentNav = document.body.getAttribute('data-nav') || '';

  /* ── 1. Bundled Default Data (Offline & Local Support) ── */
  var DEFAULT_DATA = {
    site: {
      brandName: 'Aabha Group',
      brandTagline: 'Partnership for prosperity',
      description: 'Aabha Group Pvt. Ltd. is a Kathmandu-based multi-sector corporate enterprise operating in media development, strategic advertising, IT supply, and business consultancy.'
    },
    contact: {
      email: 'aabhagroup22@gmail.com',
      phone: '01-5424314',
      address: 'Maharajgunj-03, Kathmandu, Nepal',
      hours: 'Sun - Fri: 9:00 AM - 5:00 PM'
    },
    hero: {
      eyebrow: 'Certified Private Limited · Kathmandu, Nepal',
      title: 'Strategic Solutions for Commercial Growth & Prosperity',
      lead: 'Aabha Group Pvt. Ltd. delivers institutional-grade media development, national advertising distribution, and enterprise IT hardware infrastructure for Nepal’s forward-looking organizations.'
    },
    about: {
      intro: 'Aabha Group Pvt. Ltd. was duly registered with the Office of the Company Registrar, Government of Nepal in Kathmandu on 21 September 2022 (2079 BS).',
      body: 'Founded on the core principle of "Partnership for prosperity", we collaborate closely with media networks, commercial enterprises, and institutions. Operating from our central office in Maharajgunj, Kathmandu, we deliver dependable solutions in media broadcasting, strategic advertising, and enterprise IT equipment supply.',
      vision: "To be Nepal's trusted multi-sector partner, fostering technological empowerment, media sustainability, and shared commercial prosperity.",
      mission: 'To provide high-quality media management, transparent advertising channels, and authentic IT equipment backed by integrity, professionalism, and institutional trust.'
    },
    whyUs: [
      { icon: 'shield', tag: 'Governance', title: 'Fully Compliant & Certified', text: 'Registered under Nepal Company Act with verified Company Registration (299638/079/080) and VAT credentials for 100% transparent operations.' },
      { icon: 'layers', tag: 'Capability', title: 'Integrated Multi-Sector Scope', text: 'Unifying media development, advertising reach, and IT supply under one trusted management framework for streamlined institutional efficiency.' },
      { icon: 'network', tag: 'Reach', title: 'Nationwide Network & Access', text: 'Strategic Maharajgunj headquarters with established channels across newspapers, television, radio, online portals, and tech distributors.' },
      { icon: 'handshake', tag: 'Philosophy', title: 'True Partnership Ethos', text: 'We invest in long-term mutual prosperity with our clients and partners, focusing on sustainable value creation rather than transactional services.' }
    ],
    services: [
      { id: 'media', tag: 'Broadcasting & Press', title: 'Media Development & Management', text: 'Financial and operational management support for media houses, print newspapers, radio stations, television channels, and digital YouTube networks.', points: ['Media management advisory', 'Support for radio & TV stations', 'Online journalism & digital channel scaling', 'Content distribution strategies'] },
      { id: 'advertising', tag: 'Promotion & Outreach', title: 'Strategic Advertising Solutions', text: 'High-impact advertising campaigns across leading national dailies, regional newspapers, television networks, FM radio stations, and prime outdoor hoarding boards.', points: ['National & regional press ads', 'Radio & TV commercial placements', 'Prime hoarding board arrangements', 'Cross-media campaign planning'] },
      { id: 'content', tag: 'Production & Storytelling', title: 'Documentaries & Communication', text: 'Professional production of IT-related documentaries, corporate videos, institutional communication materials, and multimedia broadcasts.', points: ['Corporate & IT documentaries', 'Visual communication content', 'Broadcast-ready audio/video packages', 'Partner network distribution'] },
      { id: 'distribution', tag: 'Network Distribution', title: 'TV Channel Sales & Distribution', text: 'Authorized agency representation, distribution, and commercial sales of domestic and international television channels across Nepal.', points: ['Channel licensing & representation', 'Broadcast distribution partnerships', 'Agency coordination & management', 'Subscriber network expansion'] },
      { id: 'it-supply', tag: 'Hardware & Infrastructure', title: 'IT & Electronics Supply', text: 'Wholesale and retail supply of enterprise computers, commercial laptops, mobile devices, networking cables, and essential electronics equipment.', points: ['Bulk computer & workstation supply', 'Mobile devices & institutional hardware', 'Networking cables & peripherals', 'Genuine warranty-backed equipment'] },
      { id: 'consulting', tag: 'Advisory & Research', title: 'Consulting, Research & Training', text: 'Specialized advisory for education, engineering, and banking projects, alongside media research, professional capacity-building seminars, and workshops.', points: ['Project advisory (Education/Banking)', 'Media audience & market research', 'Professional development seminars', 'Institutional workshops'] }
    ],
    values: [
      { title: 'Integrity & Compliance', text: 'Operating with utmost transparency, ethical governance, and statutory adherence in all commercial dealings.' },
      { title: 'Collaborative Prosperity', text: 'Believing that true success is mutual, building lasting value for partners, clients, and communities.' },
      { title: 'Quality & Authenticity', text: 'Delivering genuine IT equipment, certified media channels, and professional services without compromise.' },
      { title: 'Reliable Execution', text: 'Timely project delivery, dependable distribution channels, and responsive institutional support.' }
    ],
    process: [
      { step: '01', title: 'Diagnostic & Briefing', text: 'We review your institutional goals, media objectives, or IT infrastructure specifications in detail.' },
      { step: '02', title: 'Strategic Blueprint', text: 'We formulate a customized action plan with transparent pricing, distribution channels, and clear milestones.' },
      { step: '03', title: 'Execution & Procurement', text: 'Our team coordinates production, multi-channel rollout, or hardware procurement with strict quality control.' },
      { step: '04', title: 'Governance & Ongoing Support', text: 'We maintain regular audits, statutory warranty fulfillment, and responsive executive advisory.' }
    ],
    stats: [
      { target: 3, suffix: '+', label: 'Years Active' },
      { target: 6, suffix: '', label: 'Service Areas' },
      { target: 50, suffix: '+', label: 'Partner Clients' },
      { target: 100, suffix: '%', label: 'Tax Compliant' }
    ],
    legal: {
      regNo: '299638/079/080',
      vatNo: '610372917',
      registered: '21 September 2022',
      type: 'Private Limited Company',
      ministry: 'Office of the Company Registrar, Nepal'
    }
  };

  /* Helper: escape HTML */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── 2. Build Unified Corporate Header ── */
  function buildHeader(data) {
    var c = data.contact;
    var s = data.site;
    var l = data.legal;

    var navItems = [
      { id: 'home',     href: root + 'index.html',          label: 'Home' },
      { id: 'about',    href: root + 'pages/about-us.html', label: 'About Us' },
      { id: 'services', href: root + 'pages/services.html', label: 'Services' },
      { id: 'contact',  href: root + 'pages/contact.html',  label: 'Contact' }
    ];

    var desktopLinks = navItems.map(function (item) {
      var cls = item.id === currentNav ? ' class="active"' : '';
      return '<li><a href="' + item.href + '"' + cls + '>' + esc(item.label) + '</a></li>';
    }).join('');

    var drawerLinks = navItems.map(function (item) {
      var cls = item.id === currentNav ? ' class="active"' : '';
      return '<a href="' + item.href + '"' + cls + '>' + esc(item.label) + '</a>';
    }).join('');

    return '' +
      '<div class="corp-topline">' +
        '<div class="wrap corp-topline-inner">' +
          '<div class="topline-left">' +
            '<span class="topline-item"><svg class="ic" aria-hidden="true"><use href="#ic-pin"/></svg> ' + esc(c.address) + '</span>' +
            '<span class="topline-item"><a href="tel:' + esc(c.phone).replace(/[^+\d]/g, '') + '"><svg class="ic" aria-hidden="true"><use href="#ic-phone"/></svg> ' + esc(c.phone) + '</a></span>' +
            '<span class="topline-item"><a href="mailto:' + esc(c.email) + '"><svg class="ic" aria-hidden="true"><use href="#ic-mail"/></svg> ' + esc(c.email) + '</a></span>' +
          '</div>' +
          '<div class="topline-right">' +
            '<span class="topline-item"><svg class="ic" aria-hidden="true"><use href="#ic-clock"/></svg> ' + esc(c.hours) + '</span>' +
            '<span class="topline-reg">Reg: ' + esc(l.regNo) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="corp-nav">' +
        '<div class="wrap nav-container">' +
          '<a class="corp-brand" href="' + root + 'index.html">' +
            '<div class="corp-logo-box">' +
              '<img src="' + root + 'img/logo-mark.png" alt="Aabha Group">' +
            '</div>' +
            '<div class="corp-brand-meta">' +
              '<span class="corp-brand-name">' + esc(s.brandName) + '</span>' +
              '<span class="corp-brand-sub">' + esc(s.brandTagline) + '</span>' +
            '</div>' +
          '</a>' +
          '<ul class="corp-links">' + desktopLinks + '</ul>' +
          '<div class="nav-right">' +
            '<a href="' + root + 'pages/contact.html" class="btn btn-primary">' +
              'Get in Touch <svg class="ic" aria-hidden="true"><use href="#ic-arrow"/></svg>' +
            '</a>' +
            '<button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Toggle navigation menu" aria-expanded="false">' +
              '<span></span><span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="corp-drawer-overlay" id="drawer-overlay"></div>' +
      '<div class="corp-drawer" id="corp-drawer" aria-hidden="true">' +
        '<div class="drawer-head">' +
          '<div class="corp-brand">' +
            '<div class="corp-logo-box">' +
              '<img src="' + root + 'img/logo-mark.png" alt="Aabha Group">' +
            '</div>' +
            '<div class="corp-brand-meta">' +
              '<span class="corp-brand-name">' + esc(s.brandName) + '</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="drawer-close" id="drawer-close" aria-label="Close menu">&times;</button>' +
        '</div>' +
        '<nav class="drawer-nav">' + drawerLinks + '</nav>' +
        '<div class="drawer-foot">' +
          '<a href="' + root + 'pages/contact.html" class="btn btn-primary" style="width:100%;justify-content:center;">Get in Touch &rarr;</a>' +
          '<p style="font-size:12px;color:var(--ink-light);margin-top:14px;text-align:center;">Kathmandu, Nepal &bull; Reg: ' + esc(l.regNo) + '</p>' +
        '</div>' +
      '</div>';
  }

  /* ── 3. Build Unified Corporate Footer ── */
  function buildFooter(data) {
    var c = data.contact;
    var s = data.site;
    var l = data.legal;

    return '' +
      '<footer class="corp-footer">' +
        '<div class="wrap">' +
          '<div class="footer-columns">' +
            '<!-- Col 1: Brand & Credentials -->' +
            '<div class="footer-col">' +
              '<div class="foot-brand-box">' +
                '<div class="corp-logo-box">' +
                  '<img src="' + root + 'img/logo-mark.png" alt="Aabha Group">' +
                '</div>' +
                '<div class="corp-brand-meta">' +
                  '<span class="corp-brand-name">' + esc(s.brandName) + '</span>' +
                  '<span class="corp-brand-sub">' + esc(s.brandTagline) + '</span>' +
                '</div>' +
              '</div>' +
              '<p class="foot-desc">' + esc(s.description) + '</p>' +
              '<div class="foot-credentials">' +
                '<span class="foot-badge">&check; Reg. ' + esc(l.regNo) + '</span>' +
                '<span class="foot-badge">&check; VAT ' + esc(l.vatNo) + '</span>' +
              '</div>' +
            '</div>' +
            '<!-- Col 2: Quick Links -->' +
            '<div class="footer-col">' +
              '<h4>Quick Navigation</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + root + 'index.html">Home Overview</a></li>' +
                '<li><a href="' + root + 'pages/about-us.html">About Aabha Group</a></li>' +
                '<li><a href="' + root + 'pages/services.html">Comprehensive Services</a></li>' +
                '<li><a href="' + root + 'index.html#governance">Corporate Governance</a></li>' +
                '<li><a href="' + root + 'pages/contact.html">Contact &amp; Location</a></li>' +
              '</ul>' +
            '</div>' +
            '<!-- Col 3: Capabilities -->' +
            '<div class="footer-col">' +
              '<h4>Capabilities &amp; Scope</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + root + 'pages/services.html#media">Media Development</a></li>' +
                '<li><a href="' + root + 'pages/services.html#advertising">Strategic Advertising</a></li>' +
                '<li><a href="' + root + 'pages/services.html#content">Documentaries &amp; Video</a></li>' +
                '<li><a href="' + root + 'pages/services.html#distribution">TV Channel Distribution</a></li>' +
                '<li><a href="' + root + 'pages/services.html#it-supply">IT Hardware Supply</a></li>' +
                '<li><a href="' + root + 'pages/services.html#consulting">Advisory &amp; Consulting</a></li>' +
              '</ul>' +
            '</div>' +
            '<!-- Col 4: Corporate Office -->' +
            '<div class="footer-col">' +
              '<h4>Corporate Office</h4>' +
              '<div class="footer-contacts">' +
                '<div class="foot-contact-row">' +
                  '<svg class="ic" aria-hidden="true"><use href="#ic-pin"/></svg>' +
                  '<span>' + esc(c.address) + '</span>' +
                '</div>' +
                '<div class="foot-contact-row">' +
                  '<svg class="ic" aria-hidden="true"><use href="#ic-phone"/></svg>' +
                  '<a href="tel:' + esc(c.phone).replace(/[^+\d]/g, '') + '">' + esc(c.phone) + '</a>' +
                '</div>' +
                '<div class="foot-contact-row">' +
                  '<svg class="ic" aria-hidden="true"><use href="#ic-mail"/></svg>' +
                  '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' +
                '</div>' +
                '<div class="foot-contact-row">' +
                  '<svg class="ic" aria-hidden="true"><use href="#ic-clock"/></svg>' +
                  '<span>' + esc(c.hours) + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom-bar">' +
            '<span>&copy; ' + new Date().getFullYear() + ' ' + esc(s.brandName) + ' Pvt. Ltd. All rights reserved. &nbsp;|&nbsp; Reg: ' + esc(l.regNo) + ' &nbsp;|&nbsp; VAT: ' + esc(l.vatNo) + '</span>' +
            '<div style="display:flex;align-items:center;gap:16px;">' +
              '<a href="' + root + 'admin/admin.html" style="font-size:12px;color:rgba(255,255,255,0.4);display:inline-flex;align-items:center;gap:5px;" title="Content Manager"><svg class="ic" style="width:12px;height:12px;"><use href="#ic-shield"/></svg> Admin</a>' +
              '<button type="button" class="back-to-top-btn" id="back-to-top">&uarr; Back to Top</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<!-- Floating Quick Contacts -->' +
      '<div class="floating-actions">' +
        '<a href="tel:' + esc(c.phone).replace(/[^+\d]/g, '') + '" class="float-action-btn call" title="Call Us Direct" aria-label="Call Us">' +
          '<svg class="ic" aria-hidden="true"><use href="#ic-phone"/></svg>' +
        '</a>' +
        '<a href="mailto:' + esc(c.email) + '" class="float-action-btn mail" title="Send Email" aria-label="Send Email">' +
          '<svg class="ic" aria-hidden="true"><use href="#ic-mail"/></svg>' +
        '</a>' +
      '</div>';
  }

  /* ── 4. Inject Data Attributes ── */
  function fillDataAttrs(data) {
    document.querySelectorAll('[data-sc]').forEach(function (el) {
      var key = el.getAttribute('data-sc');
      var parts = key.split('.');
      var val = data;
      for (var i = 0; i < parts.length; i++) {
        val = val ? val[parts[i]] : undefined;
      }
      if (val !== undefined) el.textContent = val;
    });
  }

  /* ── 5. Reveal Animations ── */
  function initReveal() {
    var items = document.querySelectorAll('.reveal:not(.in-view)');
    if (!items.length) return;
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
      items.forEach(function (el) { observer.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in-view'); });
    }
  }

  /* ── 6. Interactions (Sticky Header, Drawer, Back to top) ── */
  function setupInteractions() {
    var toggleBtn = document.getElementById('mobile-toggle');
    var drawer = document.getElementById('corp-drawer');
    var overlay = document.getElementById('drawer-overlay');
    var closeBtn = document.getElementById('drawer-close');

    function openDrawer() {
      if (drawer) drawer.classList.add('open');
      if (overlay) overlay.classList.add('open');
      if (toggleBtn) {
        toggleBtn.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      if (drawer) drawer.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      if (toggleBtn) {
        toggleBtn.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
      document.body.style.overflow = '';
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var isOpen = drawer && drawer.classList.contains('open');
        isOpen ? closeDrawer() : openDrawer();
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });

    /* Back to top smooth scroll */
    var btt = document.getElementById('back-to-top');
    if (btt) {
      btt.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* Header shadow & tuck topbar on scroll */
    var siteHeader = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      if (siteHeader) {
        if (window.scrollY > 25) {
          siteHeader.classList.add('scrolled');
        } else {
          siteHeader.classList.remove('scrolled');
        }
      }
    }, { passive: true });
  }

  /* ── 7. Bootstrap Framework ── */
  function bootstrap(data) {
    var headerEl = document.getElementById('site-header');
    if (headerEl) headerEl.innerHTML = buildHeader(data);

    var footerEl = document.getElementById('site-footer');
    if (footerEl) footerEl.innerHTML = buildFooter(data);

    fillDataAttrs(data);
    setupInteractions();
    initReveal();

    window.AABHA.data = data;

    /* Invoke page-specific renderers */
    if (typeof window.renderHomePage     === 'function') window.renderHomePage(data);
    if (typeof window.renderAboutPage    === 'function') window.renderAboutPage(data);
    if (typeof window.renderServicesPage === 'function') window.renderServicesPage(data);
    if (typeof window.renderContactPage  === 'function') window.renderContactPage(data);
  }

  /* ── 8. Public Namespace ── */
  window.AABHA = window.AABHA || {};
  window.AABHA.esc = esc;
  window.AABHA.initReveal = initReveal;

  /* ── 9. Fetch & Initialize ── */
  function run() {
    fetch(root + 'data/content.json?v=' + Date.now())
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (loaded) {
        bootstrap(loaded || DEFAULT_DATA);
      })
      .catch(function () {
        bootstrap(DEFAULT_DATA);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

})();
