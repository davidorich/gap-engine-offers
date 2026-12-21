/* West Texas Dental Associates - menu, forms and GA4 conversion events */
(function () {
  'use strict';

  // [OWNER] Fill these in at launch (see BUILD-NOTES.md).
  var CONFIG = {
    ga4MeasurementId: '',   // e.g. 'G-XXXXXXXXXX'
    formEndpoint: '',       // form handler URL (POST). Empty = no data is sent anywhere yet.
    thankYouPath: '/thank-you/'
  };
  window.WTDA_CONFIG = CONFIG;

  // ---- GA4 loader (only when a real measurement ID is set) ----
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.__wtdaGtagStub = true;
  }
  if (/^G-[A-Z0-9]+$/i.test(CONFIG.ga4MeasurementId)) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4MeasurementId);
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.ga4MeasurementId);
  }

  function fire(name, params) {
    try { window.gtag('event', name, params || {}); } catch (e) { /* never block the page */ }
  }

  // ---- call_click: every tel: link ----
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (a) { fire('call_click', { link_url: a.getAttribute('href'), page_path: location.pathname }); }
  });

  // ---- appointment_booked: the booking tool calls this on confirmation ----
  window.wtdaBookingCompleted = function (details) {
    fire('appointment_booked', details && typeof details === 'object' ? details : {});
  };

  // ---- form_submitted: every appointment request form ----
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.hasAttribute('data-wtda-form')) { return; }
    e.preventDefault();
    fire('form_submitted', { form_id: form.id || 'appointment_request', page_path: location.pathname });
    var go = function () { window.location.href = CONFIG.thankYouPath; };
    if (CONFIG.formEndpoint) {
      var done = false;
      var finish = function () { if (!done) { done = true; go(); } };
      setTimeout(finish, 4000);
      try {
        fetch(CONFIG.formEndpoint, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(finish, finish);
      } catch (err) { finish(); }
    } else {
      // v0.7: no handler connected, so never show a thank-you page.
      var msg = form.querySelector('.wtda-nohandler');
      if (!msg) { msg = document.createElement('p'); msg.className = 'wtda-nohandler'; msg.setAttribute('role', 'alert'); msg.style.cssText = 'margin-top:12px;font-weight:700'; form.appendChild(msg); }
      msg.innerHTML = 'Online requests aren\'t connected yet. Please call <a href="tel:+18067926323">(806) 792-6323</a>.';
    }
  });

  // ---- mobile menu ----
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }
})();
