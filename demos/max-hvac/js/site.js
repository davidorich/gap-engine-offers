/* MAX HVAC and Plumbing Solutions - menu and GA4 conversion events.
   Events: call_click, form_submitted, booking_completed. */
(function () {
  var GA_ID = '[OWNER]'; // GA4 measurement ID goes here
  window.dataLayer = window.dataLayer || [];

  if (GA_ID.indexOf('[OWNER]') === -1 && !window.gtag) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function track(name, params) {
    params = params || {};
    params.transport_type = 'beacon';
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    } else {
      window.dataLayer.push({ event: name, params: params });
    }
  }

  // call_click: every tel: link
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (a) track('call_click', { link_url: a.getAttribute('href'), page_path: location.pathname });
  });

  // form_submitted: every form submit
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.tagName !== 'FORM') return;
    track('form_submitted', { form: f.getAttribute('data-form') || 'form', page_path: location.pathname });
    // No form handler connected (concept demo): never fake a success; ask the visitor to call.
    if (f.getAttribute('action') === '[OWNER]') {
      e.preventDefault();
      var note = f.querySelector('.form-call-note');
      if (!note) {
        note = document.createElement('p');
        note.className = 'form-call-note';
        note.setAttribute('role', 'alert');
        note.style.cssText = 'margin-top:12px;padding:12px;border-radius:8px;background:#fff3cd;color:#14233c;font-weight:600';
        note.innerHTML = 'This form isn\'t connected yet, so your message wasn\'t sent. Please call <a href="tel:+18065157104">(806) 515-7104</a>.';
        f.appendChild(note);
      }
      note.scrollIntoView({ block: 'nearest' });
    }
  }, true);

  // booking_completed: the booking tool calls this on confirmation
  window.maxBookingCompleted = function (details) {
    track('booking_completed', details || { page_path: location.pathname });
  };

  // Menu button
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.menu-btn');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
