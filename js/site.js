(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement;root.classList.add('js');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;if(RM)root.classList.add('rm');
var HOVER=matchMedia('(hover: hover)').matches;
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.cw)$$('.clip',e.target).forEach(function(c){c.classList.add('in')});io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
var pars=[];
function refresh(scope){
  $$('.rv,.ln',scope).forEach(function(el){if(!el.__o){el.__o=1;io.observe(el)}});
  $$('.clip',scope).forEach(function(c){var p=c.parentElement;p.dataset.cw='1';if(!p.__o){p.__o=1;io.observe(p)}});
  pars=$$('[data-par]');
  onScroll();
}

/* header + menü */
var hd=$('#hd'),bar=$('#bar'),burger=$('#burger'),mnu=$('#mnu');
function setMenu(o){document.body.classList.toggle('menu-open',o);root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç');mnu.setAttribute('aria-hidden',!o);root.style.overflow=o?'hidden':''}
burger.addEventListener('click',function(){setMenu(!document.body.classList.contains('menu-open'))});
$$('a',mnu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

/* kaydırma */
var vh=innerHeight,ticking=false;
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function update(){ticking=false;var sy=window.scrollY||pageYOffset;
  hd.classList.toggle('sc',sy>40);
  var max=document.documentElement.scrollHeight-vh;bar.style.transform='scaleX('+(max>0?clamp(sy/max,0,1):0)+')';
  if(RM)return;
  pars.forEach(function(im){var b=im.parentElement.getBoundingClientRect();if(b.bottom<-150||b.top>vh+150)return;var c=(b.top+b.height/2-vh/2)/vh;im.style.transform='translate3d(0,'+(-c*(+im.dataset.par)*b.height).toFixed(1)+'px,0)'});
  var pb=$('.ph-bg');if(pb&&sy<vh)pb.style.transform='translate3d(0,'+(sy*.18).toFixed(1)+'px,0)';
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){vh=innerHeight;onScroll()});

/* dil rozeti (önizlemede TR) */
var toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.appendChild(toast);var tt;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}
$$('.lang a').forEach(function(a){a.addEventListener('click',function(e){if(!a.classList.contains('on')){e.preventDefault();say('EN / DE sürümleri bu önizlemede yer almıyor.')}})});

/* sayfa geçişi */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  var u=a.getAttribute('href');if(!u||/^(#|mailto:|tel:|https?:)/.test(u))return;
  var p=u.split('#')[0];if(!p||p===location.pathname.split('/').pop())return;
  if(RM)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(function(){location.href=u},210);
});
addEventListener('pageshow',function(e){if(e.persisted)document.body.classList.remove('leaving')});

/* video modal */
var modal=$('#modal');
if(modal){var mv=$('#mv'),opener=null;
  window.openModal=function(src){opener=document.activeElement;mv.src=src;modal.hidden=false;root.style.overflow='hidden';var p=mv.play();if(p&&p.catch)p.catch(function(){})};
  var closeModal=function(){if(modal.hidden)return;modal.hidden=true;mv.pause();mv.removeAttribute('src');mv.load();root.style.overflow='';if(opener)opener.focus()};
  $('#mx').addEventListener('click',closeModal);modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
  $$('[data-video]').forEach(function(b){b.addEventListener('click',function(){window.openModal(b.dataset.video)})});
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

/* kalite videoları: görünürken oynat */
var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(RM){v.pause();return}if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.35});
$$('video.vauto').forEach(function(v){vio.observe(v)});

/* ürün önizleme (liste satırı) */
var peek=$('#peek');
if(peek&&HOVER&&!RM){var pimg=$('img',peek),tx=0,ty=0,px=0,py=0,run=false;
  var loop=function(){px+=(tx-px)*.16;py+=(ty-py)*.16;peek.style.transform='translate3d('+(px+34)+'px,'+(py-170)+'px,0) scale(1)';if(run)requestAnimationFrame(loop)};
  $$('.row').forEach(function(r){r.addEventListener('mouseenter',function(e){pimg.src=r.dataset.img;tx=px=e.clientX;ty=py=e.clientY;peek.classList.add('on');if(!run){run=true;loop()}});
    r.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
    r.addEventListener('mouseleave',function(){peek.classList.remove('on');run=false})});
}

/* formlar (önizleme: veri gönderilmez) */
$$('form.form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent')})});

window.VS={refresh:refresh,say:say};
refresh(document);
})();
