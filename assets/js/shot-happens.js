/* Shot Happens sayfası: girişteki kısa gösteri ve oynanır üç tur. Açılar oyunun kendi kuralıdır (derece). */
(function(){
var I='/assets/img/shot-happens/',R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s,k){return(k||document).querySelector(s)}function $$(s,k){return[].slice.call((k||document).querySelectorAll(s))}
function iki(e,t){return'<span lang="en">'+e+'</span><span lang="tr">'+t+'</span>'}
function nor(a){a%=360;return a>180?a-360:a<=-180?a+360:a}
function ok(w,n){return'<img src="'+I+'o-'+w+'-'+n+'.webp" alt="" width="132" height="276">'}
// Oyundaki yarım genişlikler: ok ve engel 5+5, kalkan 15+5, dış halka 12
var ENG=10,KAL=20,HAL=12,UC=110;
var U=2.43,G=.9,H0=1.95; // ok ucunun merkezden uzaklığı (birim): beklerken, saplanınca, halkada
function svg(i){return'<svg viewBox="0 0 42 80">'+i+'</svg>'}
var D={
toy:{e:'<path d="M17 0h8v50h-8z" fill="#43393b"/><path d="M14 44h14v8H14z" fill="#e2533b"/><circle cx="21" cy="64" r="13.500" fill="#f1e5cc"/><path d="M12 60a10 10 0 018-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',k:'#2a9d8f',r:'#43393b',b:'#f1e5cc',p:['#ee4b2b','#ffc83d','#2a9d8f','#fff3dc']},
candy:{e:'<path d="M16 0h10v48H16z" fill="#7b4227"/><path d="M14 40h14v9H14z" fill="#fbe3cf"/><circle cx="21" cy="64" r="14" fill="#6b3720"/><path d="M12 60a10 10 0 018-6" stroke="#a8694a" stroke-width="3" fill="none" stroke-linecap="round"/>',k:'#7b4227',r:'#8a4a2c',b:'#fbe3cf',p:['#ff6fae','#fff3dc','#7fdcc0','#ffc83d']},
ocean:{e:'<path d="M21 0v52M21 34l13-9M21 24L11 17" stroke="#8d4c57" stroke-width="9" stroke-linecap="round"/><circle cx="21" cy="62" r="13" fill="#9c5661"/><circle cx="35" cy="24" r="6" fill="#9c5661"/><circle cx="10" cy="16" r="5" fill="#9c5661"/>',k:'#ffd27a',r:'#ffb5a0',b:'#fff3dc',p:['#ff8f7a','#fff3dc','#4fc6ff','#ffd27a']},
mini:{e:'<path d="M16 0h10v52H16z" fill="#a9a9ad"/><path d="M21 44l17 17-17 17L4 61z" fill="#2f2f33"/>',k:'#2354e6',r:'#2f2f33',b:'#ffc83d',p:['#ff4b2b','#2354e6','#ffc83d','#2f2f33']},
neon:{e:'<path d="M15 0h12v46H15z" fill="#20253f" stroke="#4d5890" stroke-width="2"/><path d="M8 42h26v22H8z" fill="#141830" stroke="#4d5890" stroke-width="2"/><circle cx="21" cy="70" r="8" fill="#ff3f6e"/><circle cx="21" cy="70" r="4" fill="#ffc2d1"/>',k:'#ff3fb4',r:'#35e0ff',b:'#ff3f6e',p:['#35e0ff','#ff3fb4','#ffe04b','#fff']},
space:{e:'<path d="M17 0h8v52h-8z" fill="#99a1b3"/><path d="M2 50h38c-3 12-11 17-19 17S5 62 2 50z" fill="#c9cfdd"/><circle cx="21" cy="72" r="6" fill="#ee4b2b"/>',k:'#4fb3ff',r:'#aeb6c6',b:'#ee4b2b',p:['#ee4b2b','#4fb3ff','#ffc83d','#fff']}};
function parca(b,ic,s){var i=document.createElement('i');i.className='sh-i'+(s||'');i.style.setProperty('--b',b);i.innerHTML=ic;return i}
function yay(r,R2,a,h){ // kalkan ve halka engeli: alttan başlayan a derecesinde, ±h genişlikte halka dilimi
function n(q,d){d=(d+90)*Math.PI/180;return(Math.cos(d)*q).toFixed(3)+' '+(Math.sin(d)*q).toFixed(3)}
return'M'+n(R2,a-h)+'A'+R2+' '+R2+' 0 0 1 '+n(R2,a+h)+'L'+n(r,a+h)+'A'+r+' '+r+' 0 0 0 '+n(r,a-h)+'Z'}
function oynat(el,k,s,o){return el.animate?el.animate(k,Object.assign({duration:s,easing:'ease-out',fill:'both'},o||{})):null}
function sacil(kok,x,y,renk,n,guc){if(calm)return;for(var i=0;i<n;i++){var p=document.createElement('i');p.className='sh-tz';p.style.background=renk[i%renk.length];kok.appendChild(p);var a=Math.random()*6.283,g=guc*(.4+Math.random()*.6),dx=Math.cos(a)*g,dy=Math.sin(a)*g;
(function(p){var c='calc(var(--u)*',m=oynat(p,[{transform:'translate('+c+x+'),'+c+y+')) rotate(0)',opacity:1},{transform:'translate('+c+(x+dx)+'),'+c+(y+dy)+')) rotate(200deg)',opacity:1,offset:.45},{transform:'translate('+c+(x+dx*1.25)+'),'+c+(y+dy+1.1)+')) rotate(420deg)',opacity:0}],900+Math.random()*400);if(m)m.onfinish=function(){p.remove()};else p.remove()})(p)}}
function sek(f,yon){f.style.opacity='';oynat(f,calm?[{opacity:1},{opacity:0}]:[{transform:'translate(0,calc(var(--u)*'+f._y+')) rotate(0)',opacity:1},{transform:'translate(calc(var(--u)*'+yon*.7+'),calc(var(--u)*'+(f._y+.35)+')) rotate('+yon*130+'deg)',opacity:1,offset:.4},{transform:'translate(calc(var(--u)*'+yon*1.25+'),calc(var(--u)*'+(f._y+2.6)+')) rotate('+yon*330+'deg)',opacity:0}],900,{easing:'cubic-bezier(.3,.3,.8,.7)'})}
function koyUc(f,y){f._y=y;f.style.transform='translate(0,calc(var(--u)*'+y+'))'}
function tekme(c){if(!calm)oynat(c,[{translate:'0 0'},{translate:'0 calc(var(--u)*-.07)',offset:.3},{translate:'0 calc(var(--u)*.02)',offset:.7},{translate:'0 0'}],170)}

// Giriş: bir ok boşluğa saplanır, sıradaki engele çarpar, hedef yavaşlayıp durur. Bir kez oynar
(function(){var k=$('.sh-th');if(!k)return;var c=$('.sh-c',k),d=$('.sh-d',k),f=$('.sh-f',k),pat=$('.sh-pat',k),HU=2.15,yz=$('.sh-yz',k);koyUc(f,HU);if(calm||!window.IntersectionObserver)return;
function basla(){var hiz=62,th=-24,son=0,t=0,t1,t2,ucus=0,ev=0,dur=0;
// sıradaki atış, seçilen açı alta geldiği anda varacak biçimde zamanlanır
function an(b,en){return en+((((-b-(-24+hiz*en))%360)+360)%360)/hiz}
function enyakin(L,en){return L.map(function(b){return[an(b,en),b]}).sort(function(x,y){return x[0]-y[0]})[0]}
var EN=[20,140,255],hd;t1=enyakin([75,119,176,233,286,349],1)[0];hd=enyakin(EN,t1+1);t2=hd[0];
requestAnimationFrame(function kare(z){if(!son)son=z;var dt=Math.min(.05,(z-son)/1000);son=z;t+=dt;var v=hiz;if(dur){v=hiz*Math.max(0,1-(t-dur)/1.5)}th+=v*dt;d.style.rotate=th+'deg';
var hed=ev==0?t1:ev==1?t2:1e9,ks=t-(hed-UC/1000);
if(ks>=0&&ev<2){var o=Math.min(1,ks/(UC/1000));koyUc(f,HU+(G+(ev?.55:0)-HU)*o);if(o>=1){if(!ev){d.insertBefore(parca(nor(-th),ok('toy',0)),yz);tekme(c);koyUc(f,HU);oynat(f,[{opacity:0},{opacity:1}],220,{fill:'none'});ev=1}else{ev=2;$$('.sh-en',d)[EN.indexOf(hd[1])].classList.add('vur');sek(f,-1);sacil(c,0,1.5,['#ee4b2b','#fff3dc','#ffc83d'],7,.8);dur=t;pat.classList.add('ac');setTimeout(function(){pat.classList.remove('ac')},2900);setTimeout(function(){f.getAnimations&&f.getAnimations().forEach(function(a){a.cancel()});koyUc(f,HU);oynat(f,[{opacity:0},{opacity:1}],400,{fill:'none'})},1500)}}}
if(v>0)requestAnimationFrame(kare)})}
var g=new IntersectionObserver(function(E){if(E[0].isIntersecting){g.disconnect();setTimeout(basla,500)}},{threshold:.4});g.observe(k)})();

// Oynanır turlar
var S=$('.sh-s');if(!S)return;
var C=$('.sh-c',S),DN=$('.sh-d',S),YZ=$('.sh-yz',S),HL=$('.sh-r',S),F=$('.sh-f',S),DV=$('.sh-dv',S),PP=$('.sh-pp',S),IP=$('.sh-ip',S),AT=$('.sh-at',S),KR=$('.sh-kr',S),KB=$('.sh-kb',S),KP=$('.sh-kp',S),Q=$('.sh-q',S),MG=$('.sh-mg',S),YA=$('.sh-ya',S),KU=$('.sh-ku'),SES=$('.sh-t>.sh-gz'),TB=$$('.sh-b button'),WB=$$('.sh-dl button'),GB=$$('.sh-go button');
// n: atış, e: engeller, k: kalkanlar, h: dış halkadaki engeller, v: hız düzeni (saniye -> derece/saniye)
var T=[
{w:'toy',a:iki('Every good shot stays on the target and makes the next one harder. Tap when you see a gap.','Her isabetli atış hedefte kalır, sıradakini zorlaştırır. Boşluğu görünce dokunun.'),n:5,e:[25,150,262],k:[],h:null,v:function(){return 96}},
{w:'candy',a:iki('One hit breaks a shield, but it costs you a shot. The target changes direction, too.','Kalkan tek vuruşta kırılır ama bir atışınız gider. Hedef de arada yön değiştirir.'),n:7,e:[10,128,238],k:[70,300],h:null,v:function(t){var p=t%4.6,s=p<2?1:p<2.35?1-(p-2)/.175:p<4.25?-1:-1+(p-4.25)/.175;return 104*s}},
{w:'ocean',a:iki('The outer ring turns the other way. Shoot when both gaps line up.','Dış halka ters yönde döner. İki boşluk üst üste gelince atın.'),n:6,e:[0,95,170,275],k:[],h:[40,160,285],v:function(t){return 88+34*Math.sin(t*1.5)}}];
var tur=0,W='',elle=0,gn=0,sap,kal,kalan,th,ph,sure,ucus,drm,iska=0,yav=0,gecti=[0,0,0],son=0,gorun=0,basladi=0,anlik,zam=[],acil=0,harfi=0;
function sonra(f,m){zam.push(setTimeout(f,m))}function iptal(){zam.forEach(clearTimeout);zam=[]}
function de(e,t){SES.innerHTML=iki(e,t)}
function temiz(el){el.getAnimations&&el.getAnimations({subtree:true}).forEach(function(a){a.cancel()});$$('.sh-tz,.sh-tz2',el).forEach(function(x){x.remove()})}
function ciz(){var d=D[W],t=T[tur];temiz(S);$$('.sh-i,.sh-kn',DN).forEach(function(x){x.remove()});
t.e.forEach(function(b){DN.insertBefore(parca(b,svg(d.e),' sh-en'),YZ)});sap.forEach(function(b){DN.insertBefore(parca(b,ok(W,gn),' sh-sa'),YZ)});
var s='';kal.forEach(function(b){s+='<path d="'+yay(1.03,1.3,b,15)+'" fill="'+d.k+'" stroke="#2b2233" stroke-width=".05" stroke-linejoin="round"/>'});if(s){var g=document.createElement('i');g.className='sh-kn';g.innerHTML='<svg viewBox="-1.4 -1.4 2.8 2.8">'+s+'</svg>';DN.appendChild(g)}
HL.innerHTML=t.h?'<svg viewBox="-2.150 -2.150 4.300 4.300"><circle r="1.950" fill="none" stroke="'+d.r+'" stroke-width=".05"/>'+t.h.map(function(b){var a=(b+90)*Math.PI/180;return'<path d="'+yay(1.88,2.02,b,8)+'" fill="'+d.r+'"/><circle cx="'+Math.cos(a)*1.95+'" cy="'+Math.sin(a)*1.95+'" r=".125" fill="'+d.b+'" stroke="'+d.r+'" stroke-width=".04"/>'}).join('')+'</svg>':'';
var p='';for(var i=0;i<t.n;i++)p+='<i'+(i<kalan?'':' class="yok"')+'></i>';PP.innerHTML=p;F.innerHTML=ok(W,gn);koyUc(F,U);F.style.opacity=kalan&&drm!='iska'?1:0;yerlestir()}
function yerlestir(){DN.style.rotate=th+'deg';HL.style.rotate=ph+'deg'}
function kur(i){iptal();if(i!=null&&i!=tur){tur=i;iska=0}var t=T[tur];if(!elle&&W!=t.w)dunya(t.w);KU.innerHTML=t.a;sap=[];kal=t.k.slice();kalan=t.n;th=0;ph=0;sure=0;ucus=0;drm='oyun';acil=0;KR.hidden=true;S.classList.remove('kapali');AT.disabled=false;TB.forEach(function(b,k){b.setAttribute('aria-pressed',k==tur);b.classList.toggle('tm',!!gecti[k]);$('.sh-gz',b).hidden=!gecti[k]});ipucu();ciz()}
function ipucu(){var c=calm&&!basladi;IP.innerHTML=basladi&&!c&&(sap&&sap.length||iska||tur)?'':c?iki('Tap to start','Başlamak için dokunun'):iki('Tap to throw','Dokunun, atın');IP.hidden=!IP.innerHTML}
function dunya(k){W=k;var b=WB.filter(function(x){return x.dataset.w==k})[0],u=+b.dataset.u;S.dataset.w=k;DV.src=I+'d-'+k+'.webp';YZ.src=I+'h-'+k+'.webp';WB.forEach(function(x){x.setAttribute('aria-pressed',x==b)});
$('.sh-da').innerHTML=iki(b.dataset.aen,b.dataset.atr);$('.sh-dt').innerHTML=iki(b.dataset.ten,b.dataset.ttr);
$('.sh-du').innerHTML=u?iki('Free in the game','Oyunda ücretsiz'):iki('In the game: with Plus, or a few levels a day by watching an ad','Oyunda: Plus ile ya da reklam izleyerek günde birkaç bölüm');$('.sh-du').classList.toggle('pl2',!u);
gorunum(0)}
function gorunum(n){gn=n;GB.forEach(function(b,i){$('img',b).src=I+'o-'+W+'-'+i+'.webp';b.setAttribute('aria-pressed',i==n)})}
function at(){if(drm!='oyun'||ucus)return 0;if(calm&&!basladi){basladi=1;ipucu();uyan();return 0}anlik={sap:sap.slice(),kal:kal.slice(),kalan:kalan,iska:iska,b:basladi,g:gecti[tur]};basladi=1;IP.hidden=true;ucus=performance.now();uyan();return 1}
function geriAl(){if(!anlik||!KR.hidden&&drm=='bitti'&&acil)return;var a=anlik;anlik=null;iptal();sap=a.sap;kal=a.kal;kalan=a.kalan;iska=a.iska;basladi=a.b;gecti[tur]=a.g;ucus=0;drm='oyun';KR.hidden=true;S.classList.remove('kapali');AT.disabled=false;ciz();ipucu()}
function yakin(d,b,h){return Math.abs(nor(d-b))<h}
function vur(neden){ucus=0;drm='iska';iska++;kalan--;if(PP.children[kalan])PP.children[kalan].className='yok';var g=neden=='halka'?H0+.05:null;if(g)koyUc(F,g);sek(F,Math.random()<.5?-1:1);sacil(C,0,F._y,D[W].p,8,.8);AT.disabled=true;sonra(kartIska,calm?150:620)}
function kart(b,p,q,y,m){KB.innerHTML=b;KP.innerHTML=p;Q.innerHTML=q;Q.hidden=!q;MG.hidden=!m;YA.innerHTML=y||'';YA.hidden=!y;KR.hidden=false;S.classList.add('kapali');acil=performance.now();(q?Q:YA).focus({preventScroll:true})}
function kartIska(){KR.className='sh-kr';kart('Shot<br>Happens.',iki('So close. Go again.','Az kaldı. Bir daha deneyin.'),iki('Try again','Tekrar deneyin'),yav?iki('Back to full speed','Gerçek hıza dönün'):iska>2?iki('Slow it down (only here on the web)','Yavaşlatın (yalnız bu sayfada)'):'');de('Shot Happens. So close. Go again.','Shot Happens. Az kaldı. Bir daha deneyin.')}
function kazan(){drm='bitti';gecti[tur]=1;AT.disabled=true;if(!calm)sonra(function(){sacil(C,0,0,D[W].p,26,2.1);oynat(C,[{scale:1},{scale:1.08,offset:.25},{scale:0}],420)},260);
sonra(function(){var s=gecti[0]&&gecti[1]&&gecti[2];KR.className='sh-kr sh-kz'+(s?' sh-sn':'');TB[tur].classList.add('tm');$('.sh-gz',TB[tur]).hidden=false;
if(s)kart(iki('Cleared!','Tamamlandı!'),iki('Boss down. The game picks up from here.','Boss yenildi. Devamı oyunda.'),'',iki('Play again','Bir daha oynayın'),1);else kart(iki('Cleared!','Tamamlandı!'),tur<2&&!gecti[tur+1]?iki('The next one won’t be this nice.','Sıradaki bu kadar kibar değil.'):iki('One more round to go.','Bir tur daha var.'),iki('Next round','Sonraki tur'));de('Cleared!','Tamamlandı!')},calm?200:900)}
function varis(){var b=nor(-th),i,t=T[tur];
for(i=0;i<t.e.length;i++)if(yakin(b,t.e[i],ENG)){$$('.sh-en',DN)[i].classList.add('vur');return vur('engel')}
for(i=0;i<sap.length;i++)if(yakin(b,sap[i],ENG)){$$('.sh-sa',DN)[i].classList.add('vur');return vur('ok')}
ucus=0;kalan--;
for(i=0;i<kal.length;i++)if(yakin(b,kal[i],KAL)){kal.splice(i,1);koyUc(F,1.3);var f=F.cloneNode(true);f._y=1.3;f.classList.add('sh-tz2');ciz();C.parentNode.appendChild(f);sek(f,Math.random()<.5?-1:1);sacil(C,0,1.25,[D[W].k,D[W].k,'#fff3dc'],12,1);sonra(function(){f.remove()},950);de('Shield broken. '+kalan+' left.','Kalkan kırıldı. '+kalan+' atış kaldı.');tekme(C);if(!kalan)kazan();return}
sap.push(b);ciz();tekme(C);sacil(C,0,1.15,D[W].p,5,.5);if(kalan){oynat(F,[{opacity:0},{opacity:1}],120,{fill:'none'});de('Stuck. '+kalan+' left.','Saplandı. '+kalan+' atış kaldı.')}else kazan()}
function kare(z){if(!gorun){son=0;harfi=0;return}var dt=son?Math.min(.05,(z-son)/1000):0;son=z;
if((!calm||basladi)&&drm!='bitti'){var h=(yav?.6:1)*T[tur].v(sure);sure+=dt;th+=h*dt;if(T[tur].h)ph-=(yav?.6:1)*50*dt;yerlestir()}
if(ucus&&drm=='oyun'){var o=Math.min(1,(performance.now()-ucus)/UC),y=U+(G-U)*o,e=F._y;koyUc(F,y);if(T[tur].h&&e>=H0&&y<H0){var b=nor(-ph);if(T[tur].h.some(function(k){return yakin(b,k,HAL)})){vur('halka');o=0}}if(o>=1)varis()}
requestAnimationFrame(kare)}
function uyan(){if(!harfi&&gorun){harfi=1;son=0;requestAnimationFrame(kare)}}
// Dokunuş anında atılır; parmak kaydırmaya dönerse atış geri alınır
AT.addEventListener('pointerdown',function(e){if(e.button||calm&&!basladi)return;AT._p=1;if(at())AT._id=e.pointerId});AT.addEventListener('pointercancel',function(e){AT._p=0;if(e.pointerId===AT._id)geriAl()});AT.addEventListener('contextmenu',function(e){e.preventDefault()});
AT.addEventListener('keydown',function(e){if(e.key==' '||e.key=='Enter'){e.preventDefault();if(!e.repeat)at()}});AT.addEventListener('keyup',function(e){if(e.key==' ')e.preventDefault()});
AT.addEventListener('click',function(){if(AT._p){AT._p=0;return}at()});
function basildi(){return performance.now()-acil<320}
Q.onclick=function(){if(basildi())return;var i=tur;if(drm=='bitti'){i=[1,2,0].map(function(k){return(tur+k)%3}).filter(function(k){return!gecti[k]})[0]}kur(i);AT.focus({preventScroll:true})};
YA.onclick=function(){if(basildi())return;if(drm=='bitti'){gecti=[0,0,0];yav=0;kur(0)}else{yav=!yav;if(!yav)iska=0;kur()}AT.focus({preventScroll:true})};
TB.forEach(function(b,i){b.onclick=function(){kur(i)}});
WB.forEach(function(b){b.onclick=function(){elle=1;dunya(b.dataset.w);if(drm!='bitti')ciz()}});
GB.forEach(function(b,i){b.onclick=function(){gorunum(i);if(drm!='bitti')ciz()}});
if(window.IntersectionObserver){new IntersectionObserver(function(E){gorun=E[E.length-1].intersectionRatio>=.25;uyan()},{threshold:[0,.25,.5]}).observe(S);
// oyun ekrandayken yapışkan mağaza çubuğu saklanır
new IntersectionObserver(function(E){R.classList.toggle('sh-gor',E[E.length-1].intersectionRatio>=.35)},{threshold:[0,.35,.7]}).observe($('.sh-t'))}else gorun=1;
kur(0);uyan();
})();
