// MBS Nova Studio ana sayfa: takımyıldızı menüsü, oyun dünyaları, dil, menü, adres kopyalama.
// Oyun bilgisi index.html içindedir (.sc data-*, .pn, .s); buraya oyun eklenmez.
(function(){
function q(s){return [].slice.call(document.querySelectorAll(s))}
var W=q('.sc').map(function(e){var d=e.dataset;return[d.w,d.n,d.a,d.g]}),P=[[8, 66], [29, 20], [50, 58], [71, 30], [92, 72]],R=document.documentElement;
var qs=new URLSearchParams(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');var ps=document.getElementById('ps'),stop=calm;function lab(){var tr=R.lang=='tr';ps.classList.toggle('d',stop);ps.setAttribute('aria-label',stop?(tr?'Görüntüyü oynat':'Play motion'):(tr?'Görüntüyü durdur':'Pause motion'));document.getElementById('mb').setAttribute('aria-label',tr?'Menü':'Menu');document.getElementById('lg').setAttribute('aria-label',tr?'English':'Türkçe')}
function lang(l,k){R.dataset.lang=l;R.lang=l;document.title=R.getAttribute('data-title-'+l);lab();if(k)try{localStorage.setItem('lang',l)}catch(e){}}
var l0=R.dataset.sabit||qs.get('lang');if(l0!='tr'&&l0!='en'){try{l0=localStorage.getItem('lang')}catch(e){}if(l0!='tr'&&l0!='en')l0=/^tr\b/i.test(navigator.language||'')?'tr':'en'}lang(l0);document.getElementById('lg').onclick=function(e){var g=R.dataset.lang;if(R.dataset.sabit||g=='en'){try{localStorage.setItem('lang',g=='en'?'tr':'en')}catch(x){}}else{e.preventDefault();lang('en',1)}};
var mb=document.getElementById('mb'),nn=document.getElementById('nv');mb.onclick=function(){mb.setAttribute('aria-expanded',nn.classList.toggle('op'))};function kapa(){nn.classList.remove('op');mb.setAttribute('aria-expanded',false)}nn.onclick=kapa;
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&nn.classList.contains('op')){kapa();mb.focus()}});
var sc=q('.sc'),pn=q('.pn'),st=q('.s'),nv=document.querySelector('.nv'),v=document.querySelector('.pl video'),cur=0;
function clip(i){v.poster='/assets/video/home/'+W[i][0]+'.jpg';v.src='/assets/video/home/'+W[i][0]+'.mp4';if(!stop)v.play().catch(function(){})}
var say=0;function img(i){return '/assets/img/home/'+W[i][0]+(innerWidth<761?'-m':'')+'.webp'}
function show(i){var no=++say,o=new Image(),f=0;function ok(){if(!f&&no==say){f=1;koy(i)}}o.onload=o.onerror=ok;setTimeout(ok,1500);o.src=img(i)}
function koy(i){var s=sc[i];if(!s.style.getPropertyValue('--di')){s.style.setProperty('--di','url(/assets/img/home/'+W[i][0]+'.webp)');s.style.setProperty('--mi','url(/assets/img/home/'+W[i][0]+'-m.webp)')}sc.forEach(function(e,k){e.classList.toggle('on',k==i)});pn.forEach(function(e,k){e.classList.toggle('on',k==i)});R.style.setProperty('--n',W[i][1]);R.style.setProperty('--a',W[i][2]);clip(i)}
function put(x,y){nv.style.left=x+'%';nv.style.top=y+'%'}
function go(i,now){if(i==cur&&!now)return;var a=cur,d=i>a?1:-1;cur=i;st.forEach(function(b,k){b.setAttribute('aria-pressed',k==i)});
 if(calm||now){put(P[i][0],P[i][1]);show(i);return}
 show(i);var F=[];for(var k=a;k!=i+d;k+=d)F.push({left:P[k][0]+'%',top:P[k][1]+'%'});put(P[i][0],P[i][1]);nv.classList.remove('p');
 if(nv.animate)nv.animate(F,{duration:480,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=function(){if(cur==i)nv.classList.add('p')}}
st.forEach(function(b,i){b.onclick=function(){go(i)}});
var h=Math.max(0,W.findIndex(function(w){return w[0]==(qs.get('game')||location.hash.slice(1))}));go(h,1);
q('[data-copy]').forEach(function(b){b.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy).then(function(){b.dataset.ok=1;setTimeout(function(){delete b.dataset.ok},2000)})}});
// Dokunmatik kaydırma
var x0=null,y0,vw=document.querySelector('.hero');vw.addEventListener('touchstart',function(e){x0=e.touches.length==1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});vw.addEventListener('touchcancel',function(){x0=null});vw.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>60&&Math.abs(d)>1.5*Math.abs(y))go(Math.max(0,Math.min(4,cur+(d<0?1:-1))))});
// Kart üstüne gelince gerçek oynanış
if(matchMedia('(hover:hover)').matches&&!calm)q('a.cd').forEach(function(c){var m;c.onmouseenter=function(){m=document.createElement('video');m.muted=m.loop=m.playsInline=true;m.src='/assets/video/home/'+c.dataset.k+'.mp4';c.querySelector('.im').appendChild(m);m.play().catch(function(){})};c.onmouseleave=function(){if(m)m.remove()}});
// Ateş böcekleri / kıvılcımlar
var cv=document.querySelector('canvas'),g=cv.getContext('2d'),D=[],vis=1;function size(){cv.width=cv.clientWidth;cv.height=cv.clientHeight}size();addEventListener('resize',size);
for(var i=0;i<26;i++)D.push([Math.random(),Math.random(),.6+Math.random()*1.8,Math.random()*6.3,.2+Math.random()*.5]);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;kos();if(vis){if(!stop)v.play().catch(function(){})}else v.pause()}).observe(vw);
var rf=0;function kos(){cancelAnimationFrame(rf);if(vis&&!stop)rf=requestAnimationFrame(tick)}ps.onclick=function(){stop=!stop;lab();if(stop)v.pause();else v.play().catch(function(){});kos()};
addEventListener('load',function(){setTimeout(function(){if(!(navigator.connection||{}).saveData)W.forEach(function(w,i){new Image().src=img(i)})},1500)});
function tick(t){g.clearRect(0,0,cv.width,cv.height);D.forEach(function(d){var y=((d[1]-t*d[4]*.00004)%1+1)%1,x=d[0]+Math.sin(t*.0004+d[3])*.012;g.globalAlpha=.35+.45*Math.sin(t*.0016+d[3]);if(g.globalAlpha<0)return;g.fillStyle='rgb('+W[cur][3]+')';g.beginPath();g.arc(x*cv.width,y*cv.height,d[2],0,7);g.fill()});kos()}
})();
