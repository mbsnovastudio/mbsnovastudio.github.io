(function(){function q(s,k){return [].slice.call((k||document).querySelectorAll(s))}
var R=document.documentElement,qs=new URLSearchParams(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ua=navigator.userAgent;R.classList.add('js');
if(/android/i.test(ua))R.dataset.os='and';else if(/iphone|ipad|ipod/i.test(ua))R.dataset.os='ios';
var stop=calm,ps=q('.ps'),vs=q('video');
function lang(l,k){R.dataset.lang=R.lang=l;document.title=R.dataset[l=='tr'?'titleTr':'titleEn'];document.getElementById('mb').setAttribute('aria-label',l=='tr'?'Menü':'Menu');q('[data-en][data-tr]').forEach(function(i){i.setAttribute('aria-label',i.dataset[l])});lab();if(k)try{localStorage.setItem('lang',l)}catch(e){}}
function lab(){var tr=R.lang=='tr';ps.forEach(function(b){b.classList.toggle('d',stop);b.setAttribute('aria-label',stop?(tr?'Görüntüyü oynat':'Play motion'):(tr?'Görüntüyü durdur':'Pause motion'))})}
var l0=R.dataset.sabit||qs.get('lang');if(l0!='tr'&&l0!='en'){try{l0=localStorage.getItem('lang')}catch(e){}if(l0!='tr'&&l0!='en')l0=/^tr\b/i.test(navigator.language||'')?'tr':'en'}lang(l0);
document.getElementById('lg').onclick=function(e){var g=R.dataset.lang;if(R.dataset.sabit||g=='en'){try{localStorage.setItem('lang',g=='en'?'tr':'en')}catch(x){}}else{e.preventDefault();lang('en',1)}};
var mb=document.getElementById('mb'),nn=document.getElementById('nv');mb.onclick=function(){mb.setAttribute('aria-expanded',nn.classList.toggle('op'))};
// Klipler yalnız görünürken oynar
function oy(v,g){v._g=g;if(g&&!stop){if(!v.src&&v.dataset.src)v.src=v.dataset.src;v.play().catch(function(){})}else v.pause()}
var io=new IntersectionObserver(function(E){E.forEach(function(e){oy(e.target,e.isIntersecting)})},{threshold:.25});vs.forEach(function(v){if(calm)v.removeAttribute('autoplay');io.observe(v)});
ps.forEach(function(b){b.onclick=function(){stop=!stop;lab();vs.forEach(function(v){oy(v,v._g)})}});
// Güçlendiriciler: klipler sırayla oynar; ziyaretçi birini seçince o klip döner, sıra durur
var gv=document.querySelector('.hv video');if(gv)(function(){var gb=q('.gc button'),gi=0,yol=gv.dataset.src.replace(/[^\/]+$/,'');
function guc(i){gi=i;gb.forEach(function(b,k){b.setAttribute('aria-pressed',k==i);b.style.setProperty('--i',0)});var n=gb[i].dataset.g;gv.poster=yol+'g-'+n+'.jpg';gv.src=yol+'g-'+n+'.mp4'}
var pi=new IntersectionObserver(function(E){if(E[0].isIntersecting){if(!gv.poster)gv.poster=gv.dataset.poster;pi.disconnect()}},{rootMargin:'500px'});pi.observe(gv);
gb.forEach(function(b,i){b.onclick=function(){gv.loop=true;guc(i);if(stop){gv.currentTime=0;gv.play().catch(function(){})}else oy(gv,1)}});
gv.onended=function(){if(stop)return;guc((gi+1)%gb.length);if(gv._g)gv.play().catch(function(){})};
gv.ontimeupdate=function(){if(gv.duration)gb[gi].style.setProperty('--i',gv.currentTime/gv.duration)};
})();
// Alt bilgi listeleri (telefonda açılır)
q('footer .fg>div').forEach(function(d){var h=d.querySelector('h2'),u=d.querySelector('ul');if(!h||!u||u.children.length<5)return;d.classList.add('fk');var b=document.createElement('button');b.type='button';b.setAttribute('aria-expanded',false);while(h.firstChild)b.appendChild(h.firstChild);h.appendChild(b);b.onclick=function(){b.setAttribute('aria-expanded',d.classList.toggle('ac'))}});
// Oda onarımı: sürükle, dokun ya da ok tuşları
q('.oda').forEach(function(o){var k=o.querySelector('.ks'),r=o.querySelector('input'),el=0;function koy(p){p=Math.max(0,Math.min(100,p));o.style.setProperty('--p',p);r.value=p}
function yer(e){var b=k.getBoundingClientRect();koy((e.clientX-b.left)/b.width*100)}
var sx,sy; // el: 1 = dokunuldu, yön belli değil; 2 = sürükleniyor. Dikey kaydırma sürgüyü oynatmaz
k.onpointerdown=function(e){sx=e.clientX;sy=e.clientY;el=1;if(e.pointerType=='mouse'){el=2;o._d=1;k.setPointerCapture(e.pointerId);yer(e)}};k.onpointermove=function(e){if(el==1){var x=Math.abs(e.clientX-sx),y=Math.abs(e.clientY-sy);if(x>8&&x>y){el=2;o._d=1}else if(y>8)el=0}if(el==2)yer(e)};k.onpointerup=function(e){if(el){o._d=1;yer(e)}el=0};k.onpointercancel=function(){el=0};r.oninput=function(){o._d=1;koy(+r.value)};
o._ac=function(){if(o._a||o._d)return;o._a=1;if(calm)return;var t0;koy(4);requestAnimationFrame(function f(t){if(o._d)return;t0=t0||t;var x=Math.min(1,(t-t0)/1500);x=1-Math.pow(1-x,3);koy(4+x*54);if(x<1)requestAnimationFrame(f)})}});
var oi=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting)setTimeout(e.target._ac,140*q('.oda').indexOf(e.target))})},{threshold:.4});q('.oda').forEach(function(o){oi.observe(o)});
q('.sec button').forEach(function(b){b.onclick=function(){q('.sec button').forEach(function(x){x.setAttribute('aria-pressed',x==b)});q('.oda').forEach(function(o){o.classList.toggle('on',o.dataset.k==b.dataset.k)})}});
// Telefonda sabit mağaza düğmesi: sayfadaki düğmeler görünmüyorken
// iPhone Safari'de Apple'ın kendi şeridi üstte görünür; o zaman bu çubuk çıkmaz
var srt=document.querySelector('meta[name=apple-itunes-app]')&&/iphone|ipod/i.test(ua)&&/version\/[\d.]+.*safari/i.test(ua)&&!/crios|fxios|edgios|gsa\/|fban|fbav|instagram/i.test(ua);
var yp=document.querySelector('.yap'),gr=new Set();var bi=new IntersectionObserver(function(E){E.forEach(function(e){gr[e.isIntersecting?'add':'delete'](e.target)});var ac=!gr.size&&!srt;yp.classList.toggle('ac',ac);yp.setAttribute('aria-hidden',!ac)});q('main .st').forEach(function(s){bi.observe(s)});
})();
