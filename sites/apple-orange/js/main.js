(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var els=document.querySelectorAll('.reveal');
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
else{var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)});
 setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},2500);}
// hero image grows from .92 to 1 while scrolling
var m=document.querySelector('.hero-media');
if(m&&!rm){var t=false;function f(){t=false;var y=Math.min(scrollY/(innerHeight*.5),1);m.style.setProperty('--s',(.92+.08*y).toFixed(4))}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(f)}},{passive:true});f()}
})();
