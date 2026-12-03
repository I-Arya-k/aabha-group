/* ==========================================================
   services.js — Aabha Group Pvt. Ltd.
   Services Page Interactive Logic
   ========================================================== */
(function () {
  'use strict';

  window.renderServicesPage = function (data) {
    if (!data) return;

    if (window.AABHA && window.AABHA.initReveal) {
      window.AABHA.initReveal();
    }
  };

  if (window.AABHA && window.AABHA.data) {
    window.renderServicesPage(window.AABHA.data);
  }
})();
