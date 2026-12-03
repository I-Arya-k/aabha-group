/* ==========================================================
   home.js — Aabha Group Pvt. Ltd.
   Homepage interactive components: gallery filtering & counter animations
   ========================================================== */
(function () {
  'use strict';

  window.renderHomePage = function (data) {
    if (!data) return;

    /* 1. Stat count-up animation */
    var statGrid = document.querySelector('.stat-grid-visual');
    if (statGrid && 'IntersectionObserver' in window) {
      var statObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            statGrid.querySelectorAll('.num').forEach(function (el) {
              var target = parseInt(el.getAttribute('data-target'), 10) || 0;
              var suffix = el.getAttribute('data-suffix') || '';
              var duration = 1200;
              var start = performance.now();
              function tick(now) {
                var p = Math.min((now - start) / duration, 1);
                var eased = 1 - Math.pow(1 - p, 3);
                var val = Math.round(target * eased);
                el.innerHTML = val + '<span class="gold">' + suffix + '</span>';
                if (p < 1) requestAnimationFrame(tick);
              }
              requestAnimationFrame(tick);
            });
            statObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      statObs.observe(statGrid);
    }

    /* 2. Gallery category filter buttons */
    var filterBtns = document.querySelectorAll('.filter-btn');
    var galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length && galleryItems.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterBtns.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');

          var filter = btn.getAttribute('data-filter');

          galleryItems.forEach(function (item) {
            var cat = item.getAttribute('data-category');
            if (filter === 'all' || cat === filter) {
              item.style.display = 'block';
              setTimeout(function () {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              }, 10);
            } else {
              item.style.opacity = '0';
              item.style.transform = 'scale(0.95)';
              setTimeout(function () {
                item.style.display = 'none';
              }, 250);
            }
          });
        });
      });
    }

    /* 3. Re-trigger reveal animations */
    if (window.AABHA && window.AABHA.initReveal) {
      window.AABHA.initReveal();
    }
  };

  /* Self-execute if data is already available */
  if (window.AABHA && window.AABHA.data) {
    window.renderHomePage(window.AABHA.data);
  }
})();
