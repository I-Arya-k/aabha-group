/* ==========================================================
   leadership.js — Aabha Group Pvt. Ltd.
   Leadership Messages Page: dynamic rendering & role filter tabs
   ========================================================== */
(function () {
  'use strict';

  var ROLE_STYLES = {
    'chairman': {
      accent: 'var(--c-blue)',
      subtle: 'var(--c-blue-subtle)',
      avatarBg: 'linear-gradient(135deg, var(--c-blue) 0%, #091C38 100%)',
      initials: 'CH',
      ctaHref: 'contact.html',
      ctaText: 'Connect with Executive Office'
    },
    'director': {
      accent: 'var(--c-green)',
      subtle: 'var(--c-green-subtle)',
      avatarBg: 'linear-gradient(135deg, var(--c-green) 0%, #052e16 100%)',
      initials: 'DR',
      ctaHref: 'ongoing-projects.html',
      ctaText: 'View Ongoing Projects'
    },
    'managing-director': {
      accent: '#B45309',
      subtle: 'var(--c-gold-subtle)',
      avatarBg: 'linear-gradient(135deg, #B45309 0%, #0F172A 100%)',
      initials: 'MD',
      ctaHref: 'services.html',
      ctaText: 'Explore Our Services'
    }
  };

  function resolveImage(path) {
    if (!path) return '';
    if (/^(https?:|data:|\/)/i.test(path)) return path;
    var root = document.body.getAttribute('data-root') || '';
    return root + path;
  }

  function getInitials(name, fallback) {
    if (!name || /office of the|yet to be selected/i.test(name)) return fallback;
    var parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function bindFilters() {
    var tabs = document.querySelectorAll('#leadership-tabs .filter-btn');
    var cards = document.querySelectorAll('#leadership-stack .leader-card');
    if (!tabs.length || !cards.length) return;

    function applyFilter(filter) {
      tabs.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-leader-filter') === filter);
      });
      cards.forEach(function (card) {
        var id = card.getAttribute('data-leader-id');
        card.style.display = (filter === 'all' || id === filter) ? 'block' : 'none';
      });
    }

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-leader-filter'));
      });
    });

    // Support URL hash (#chairman, #director, #managing-director)
    var hash = (window.location.hash || '').replace('#', '');
    if (hash && document.querySelector('.leader-card[data-leader-id="' + hash + '"]')) {
      applyFilter('all');
      var target = document.getElementById(hash);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }

  window.renderLeadershipPage = function (data) {
    var esc = (window.AABHA && window.AABHA.esc) ? window.AABHA.esc : function (s) { return String(s || ''); };
    var stack = document.getElementById('leadership-stack');

    if (stack && data && Array.isArray(data.leadershipMessages) && data.leadershipMessages.length) {
      stack.innerHTML = data.leadershipMessages.map(function (item) {
        var id = item.id || 'chairman';
        var st = ROLE_STYLES[id] || ROLE_STYLES.chairman;
        var avatarInner = item.photo
          ? '<img src="' + esc(resolveImage(item.photo)) + '" alt="' + esc(item.name || item.role) + '">'
          : esc(getInitials(item.name, st.initials));

        var paragraphsHtml = (item.paragraphs || []).map(function (p) {
          return '<p>' + esc(p) + '</p>';
        }).join('');

        return '' +
          '<article class="leader-card reveal" id="' + esc(id) + '" data-leader-id="' + esc(id) + '" style="--leader-accent:' + st.accent + ';--leader-subtle:' + st.subtle + ';">' +
            '<div class="leader-card-grid">' +
              '<aside class="leader-profile-aside">' +
                '<div class="leader-avatar" style="background:' + st.avatarBg + ';">' + avatarInner + '</div>' +
                '<span class="leader-role-pill">' + esc(item.role || '') + '</span>' +
                '<h3>' + esc(item.name || '') + '</h3>' +
                '<div class="leader-desig">' + esc(item.designation || '') + '</div>' +
              '</aside>' +
              '<div class="leader-message-content">' +
                '<span class="sec-kicker" style="color:' + st.accent + ';">' + esc(item.kicker || ('Message from ' + (item.role || ''))) + '</span>' +
                '<blockquote class="leader-quote">&ldquo;' + esc(item.quote || '') + '&rdquo;</blockquote>' +
                '<div class="leader-body">' + paragraphsHtml + '</div>' +
                '<div class="leader-sign">' +
                  '<div>' +
                    '<strong>' + esc(item.name || '') + '</strong>' +
                    '<span>' + esc(item.designation || '') + ' &bull; Maharajgunj, Kathmandu</span>' +
                  '</div>' +
                  '<a href="' + st.ctaHref + '" class="division-action" style="color:' + st.accent + ';">' + st.ctaText + ' &rarr;</a>' +
                '</div>' +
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
    window.renderLeadershipPage(window.AABHA.data);
  } else {
    bindFilters();
  }
})();
