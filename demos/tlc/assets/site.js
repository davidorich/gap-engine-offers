
document.querySelectorAll('.menu-btn').forEach(function(b){b.addEventListener('click',function(){var m=document.getElementById('menu');m.classList.toggle('open');b.setAttribute('aria-expanded',m.classList.contains('open'));});});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var n=f.querySelector('.notice');if(n){n.style.display='block';n.focus();}});});
