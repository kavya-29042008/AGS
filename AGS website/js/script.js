(function(){
var WA='917299918664';
var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
/* plans filter */
var grid=document.getElementById('plans');
if(grid){
 var cards=[].slice.call(grid.querySelectorAll('.plan')),cat='All',q='';
 var none=document.getElementById('none');
 function apply(){var c=0;cards.forEach(function(p){
  var ok=(cat==='All'||p.dataset.cat===cat)&&(!q||p.textContent.toLowerCase().indexOf(q)>-1);
  p.style.display=ok?'':'none';if(ok)c++});
  none.style.display=c?'none':'block'}
 document.querySelectorAll('.filters button').forEach(function(btn){btn.addEventListener('click',function(){
  document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});
  btn.classList.add('on');cat=btn.dataset.cat;apply()})});
 document.getElementById('q').addEventListener('input',function(e){q=e.target.value.trim().toLowerCase();apply()});
 if(location.hash){var t=document.querySelector(location.hash);if(t&&t.classList.contains('plan')){var d=t.querySelector('details');if(d)d.open=true}}
}
/* lightbox */
var lb=document.getElementById('lb');
if(lb){var im=lb.querySelector('img');
 document.querySelectorAll('.gal img').forEach(function(i){i.addEventListener('click',function(){im.src=i.src;im.alt=i.alt;lb.classList.add('on')})});
 lb.addEventListener('click',function(){lb.classList.remove('on')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
/* enquiry form -> WhatsApp */
var f=document.getElementById('enq');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
 var d=new FormData(f);
 var m='Hello AGS Insurance,%0AName: '+encodeURIComponent(d.get('name'))+'%0APhone: '+encodeURIComponent(d.get('phone'))+'%0AInterested in: '+encodeURIComponent(d.get('topic'))+'%0AMessage: '+encodeURIComponent(d.get('msg')||'-');
 window.open('https://wa.me/'+WA+'?text='+m,'_blank','noopener')})}
})();
