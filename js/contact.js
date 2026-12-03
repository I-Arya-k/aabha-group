/* ==========================================================
   contact.js — Aabha Group Pvt. Ltd.
   Contact Page Interactive Logic & Mailto Handler
   ========================================================== */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.renderContactPage = function (data) {
    if (!data) return;

    var c = data.contact;

    /* 1. URL Query Param preselect for service */
    var params = new URLSearchParams(window.location.search);
    var requestedSvc = params.get('service');
    var selectEl = document.getElementById('f-service');
    if (requestedSvc && selectEl) {
      for (var i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].text.toLowerCase().indexOf(requestedSvc.toLowerCase()) !== -1) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    }

    /* 2. Form Submission Handler */
    var form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = (document.getElementById('f-name') || {}).value || '';
        var org = (document.getElementById('f-org') || {}).value || '';
        var email = (document.getElementById('f-email') || {}).value || '';
        var phone = (document.getElementById('f-phone') || {}).value || '';
        var service = (document.getElementById('f-service') || {}).value || 'General Inquiry';
        var message = (document.getElementById('f-msg') || {}).value || '';

        var subject = 'Aabha Group Inquiry: ' + service + ' - ' + name;
        var body = 'Full Name: ' + name + '\n' +
          'Organization: ' + org + '\n' +
          'Email: ' + email + '\n' +
          'Phone: ' + phone + '\n' +
          'Division / Service: ' + service + '\n\n' +
          'Inquiry Details:\n' + message;

        var note = document.getElementById('form-note');
        if (note) {
          note.style.display = 'block';
          note.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        var mailtoUrl = 'mailto:' + encodeURIComponent(c.email) +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(body);

        window.location.href = mailtoUrl;
      });
    }

    if (window.AABHA && window.AABHA.initReveal) {
      window.AABHA.initReveal();
    }
  };

  if (window.AABHA && window.AABHA.data) {
    window.renderContactPage(window.AABHA.data);
  }
})();
