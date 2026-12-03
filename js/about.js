/* ==========================================================
   about.js — Aabha Group Pvt. Ltd.
   About Us Page Interactive Logic
   ========================================================== */
(function () {
  'use strict';

  window.renderAboutPage = function (data) {
    if (!data) return;

    if (window.AABHA && window.AABHA.initReveal) {
      window.AABHA.initReveal();
    }
  };

  if (window.AABHA && window.AABHA.data) {
    window.renderAboutPage(window.AABHA.data);
  }
})();
