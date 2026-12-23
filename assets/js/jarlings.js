(function(){function q(s,k){return [].slice.call((k||document).querySelectorAll(s))}
var D={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]},th=document.querySelector('.th'),jr=q('.jr'),bt=document.querySelector('.bt'),cz,dr=document.querySelector('.kl2'),ilk=1;
function tr(){return document.documentElement.lang=='tr'}
var IM=document.querySelector('.yz1').getAttribute('src').replace(/[^/]+$/,'');['jar-mutlu','jar-of'].forEach(function(n){new Image().src=IM+n+'.webp'});
function yuz(j,n){j.querySelector('.yz1').src=IM+'jar-'+n+'.webp'}
function var_(x,y){return jr.find(function(j){return !j._g&&+j.dataset.x==x&&+j.dataset.y==y})}
function yaz(){var n=jr.filter(function(j){return !j._g}).length;dr.textContent=n?(tr()?n+' Jarling kaldı':n+(n>1?' Jarlings':' Jarling')+' to go'):(tr()?'Herkes evinde!':'Everyone is home!');dr.classList.toggle('gz',!n)}
// Bir Jarling'e dokununca okunun yönünde yürür; yol kapalıysa engele kadar gidip döner
function yuru(j){if(j._g||j._m)return;jr.forEach(function(k){k.classList.remove('zpl')});var d=D[j.dataset.d],x=+j.dataset.x+d[0],y=+j.dataset.y+d[1],n=0,e;
while(x>=0&&x<4&&y>=0&&y<4){e=var_(x,y);if(e)break;n++;x+=d[0];y+=d[1]}
if(!e){clearTimeout(cz);var od=document.activeElement==j;j._g=1;j.disabled=true;if(od){var kl=jr.find(function(k){return !k._g});if(kl)kl.focus({preventScroll:true})}yuz(j,'mutlu');j.classList.add('git');j.style.zIndex=8;j.style.transform='translate('+d[0]*(n+1)*100+'%,'+d[1]*(n+1)*100+'%)';yaz();
if(jr.every(function(k){return k._g}))setTimeout(function(){bt.hidden=false;var a=document.activeElement;if(od||!a||a==document.body)document.querySelector('.dg').focus({preventScroll:true})},620)}
else{j._m=1;yuz(j,'of');dr.textContent=tr()?'Yol kapalı, önce öndeki çıksın':'The way is blocked';clearTimeout(cz);cz=setTimeout(yaz,1600);j.classList.add('carp');j.style.transform='translate('+d[0]*(n*100+16)+'%,'+d[1]*(n*100+16)+'%)';setTimeout(function(){if(!e._g){yuz(e,'of');e.classList.add('dur')}j.style.transform=''},190);setTimeout(function(){e.classList.remove('dur');if(!e._g)yuz(e,'normal');j.classList.remove('carp');yuz(j,'normal');j._m=0},650)}}
jr.forEach(function(j){j.onclick=function(){yuru(j)}});yaz();
document.querySelector('.tk').onclick=function(){jr.forEach(function(j){j._g=0;j.disabled=false;j.classList.remove('git');j.style.transform='';j.style.zIndex='';yuz(j,'normal')});bt.hidden=true;yaz();jr[2].focus({preventScroll:true})};
document.getElementById('lg').addEventListener('click',yaz);
// İlk görünüşte açık olan bir Jarling zıplayarak kendini gösterir
new IntersectionObserver(function(E,o){if(E[0].isIntersecting){o.disconnect();jr[2].classList.add('zpl')}},{threshold:.5}).observe(th);
// Yuvalar: adıma dokundukça resim bir sonraki hâline geçer
var y0=document.querySelector('.y0'),y1=document.querySelector('.y1'),yu='cabin',as={cabin:0,garden:0,greenhouse:0},sira=0,yr=document.querySelector('.yr'),bz,gz;
function ad(k,n){return IM+k+'-'+n+'-600.webp 600w, '+IM+k+'-'+n+'-900.webp 900w'}
function ciz(){var n=as[yu],no=++sira,s=ad(yu,n);q('.ya ol').forEach(function(o){o.hidden=o.dataset.y!=yu});q('.yt button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.y==yu)});
q('.ya ol[data-y='+yu+'] button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.a<=n);b.classList.toggle('sn',+b.dataset.a==n+1)});
if(y0.srcset==s){y1.classList.remove('gorun');yr.classList.remove('bek');return}clearTimeout(bz);bz=setTimeout(function(){yr.classList.add('bek')},350);var im=new Image();im.onerror=function(){if(no!=sira)return;clearTimeout(bz);yr.classList.remove('bek');var m=/([a-z]+)-(\d)-\d+\.webp/.exec(y0.srcset);if(m&&m[1]==yu){as[yu]=+m[2];ciz()}};im.sizes=y0.sizes;im.onload=function(){if(no!=sira)return;clearTimeout(bz);yr.classList.remove('bek');y1.classList.remove('gorun');y1.srcset=s;void y1.offsetWidth;y1.classList.add('gorun');setTimeout(function(){if(no!=sira)return;y0.srcset=s;y0.src=IM+yu+'-'+n+'-900.webp';y0.decode().catch(function(){}).then(function(){if(no==sira)y1.classList.remove('gorun')})},720);if(n<5){var g=new Image();g.sizes=y0.sizes;g.srcset=ad(yu,n+1)}};im.srcset=s}
q('.ya li button').forEach(function(b){b.onclick=function(){clearTimeout(gz);var a=+b.dataset.a;as[yu]=as[yu]==a?a-1:a;ciz()}});
q('.yt button').forEach(function(b){b.onclick=function(){clearTimeout(gz);yu=b.dataset.y;ciz()}});
q('.ya ol button[data-a="1"]').forEach(function(b){b.classList.add('sn')});
document.querySelector('.dg').onclick=function(e){if(innerWidth<=760){e.preventDefault();yr.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}gz=setTimeout(function(){yu='cabin';if(!as.cabin)as.cabin=1;ciz()},900)};
var hu=document.querySelector('.hu');new IntersectionObserver(function(E){hu.classList.toggle('gor',E[0].isIntersecting)},{threshold:.35}).observe(hu);
})();
