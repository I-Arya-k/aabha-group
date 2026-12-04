// =================================================================
// CONTACT.JS — contact.php only.
// The main contact info block (#contact-info) is filled in by
// common.js's renderContact(), which runs on every page. This file
// only handles one contact-page-specific behaviour: pre-selecting
// a tour in the enquiry form when arriving from a package's
// "Enquire" link (e.g. contact.php?tour=Everest+Base+Camp+Trek).
// =================================================================

(function(){
  const tour = new URLSearchParams(location.search).get('tour');
  if(!tour) return;
  const select = document.querySelector('form select');
  if(!select) return;
  const match = Array.from(select.options).find(o => o.text.trim().toLowerCase() === tour.trim().toLowerCase());
  if(match) select.value = match.value;
})();
