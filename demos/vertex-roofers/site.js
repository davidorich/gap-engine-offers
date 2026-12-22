(function(){
  var top=document.querySelector('.top'),btn=document.querySelector('.menu'),bar=document.querySelector('.bar'),first=document.querySelector('main .go');
  function set(open){top.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false')}
  btn.addEventListener('click',function(){set(!top.classList.contains('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&top.classList.contains('open')){set(false);btn.focus()}});
  document.addEventListener('click',function(e){if(!top.contains(e.target))set(false)});
  document.querySelectorAll('.top nav a:not(.go)').forEach(function(a){if(a.pathname===location.pathname)a.setAttribute('aria-current','page')});
  /* the phone bar waits while the page's own Call button is in view */
  if(bar&&first&&'IntersectionObserver' in window)new IntersectionObserver(function(e){bar.classList.toggle('wait',e[0].isIntersecting)}).observe(first);
  function send(name,data){if(typeof window.gtag==='function')window.gtag('event',name,data||{})}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
    if(a)send(a.protocol==='tel:'?'call_click':'email_click',{page_path:location.pathname});
  });
  document.addEventListener('submit',function(e){send('form_submitted',{page_path:location.pathname,form_id:e.target.id||''})});
  window.vertexBookingCompleted=function(data){send('booking_completed',data)};
  /* Opened from a folder instead of a web server: point folder links at their index.html. */
  if(location.protocol==='file:')document.querySelectorAll('a[href]').forEach(function(a){
    var h=a.getAttribute('href');
    if(/^\.\.?\//.test(h))a.setAttribute('href',h.replace(/\/(#.*)?$/,'/index.html$1'));
  });
})();
