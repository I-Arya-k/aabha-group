/* ==========================================================
   projects.js — Aabha Group Pvt. Ltd.
   Ongoing Projects Page: dynamic rendering (1-4) & sector filtering
   ========================================================== */
(function () {
  'use strict';

  function resolveImage(path) {
    if (!path) return '../img/division-media.jpg';
    if (/^(https?:|data:|\/)/i.test(path)) return path;
    var root = document.body.getAttribute('data-root') || '';
    return root + path;
  }

  function bindFilters() {
    var filterBtns = document.querySelectorAll('#project-filter-bar .filter-btn');
    var cards = document.querySelectorAll('#projects-grid .project-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-proj-filter');
        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
            setTimeout(function () {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(8px)';
            setTimeout(function () {
              card.style.display = 'none';
            }, 220);
          }
        });
      });
    });
  }

  window.renderProjectsPage = function (data) {
    var esc = (window.AABHA && window.AABHA.esc) ? window.AABHA.esc : function (s) { return String(s || ''); };
    var grid = document.getElementById('projects-grid');

    if (grid && data && Array.isArray(data.ongoingProjects) && data.ongoingProjects.length) {
      var list = data.ongoingProjects;

      grid.innerHTML = list.map(function (p, idx) {
        var num = p.number != null ? p.number : (idx + 1);
        var padded = num < 10 ? ('0' + num) : String(num);
        var desc = p.description || p.summary || '';
        return '' +
          '<article class="project-card reveal" data-category="' + esc(p.category || 'media') + '">' +
            '<div class="project-media">' +
              '<div class="project-media-badges">' +
                '<span class="project-sector-badge">Project ' + esc(num) + ' &bull; ' + esc(p.sector || 'Active Sector') + '</span>' +
                '<span class="project-status-pill"><span class="pulse-dot"></span> Ongoing</span>' +
              '</div>' +
              '<img src="' + esc(resolveImage(p.image)) + '" alt="' + esc(p.title || ('Project ' + num)) + '">' +
            '</div>' +
            '<div class="project-body">' +
              '<h3>' + esc(num) + '. ' + esc(p.title || '') + '</h3>' +
              '<p>' + esc(desc) + '</p>' +
              '<div class="project-foot">' +
                '<span style="font-size:12px;font-weight:700;color:var(--ink-muted);">Project ' + esc(padded) + ' &bull; ' + esc(p.sector || 'Aabha Group') + '</span>' +
                '<a href="contact.html" class="division-action">Inquire About Project &rarr;</a>' +
              '</div>' +
            '</div>' +
          '</article>';
      }).join('');
    }

    bindFilters();

    if (window.AABHA && window.AABHA.initReveal) {
      window.AABHA.initReveal();
    }
  };

  if (window.AABHA && window.AABHA.data) {
    window.renderProjectsPage(window.AABHA.data);
  } else {
    bindFilters();
  }
})();
