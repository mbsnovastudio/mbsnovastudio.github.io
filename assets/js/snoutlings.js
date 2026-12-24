(function(){function q(s){return [].slice.call(document.querySelectorAll(s))}function b1(s){return document.querySelector(s)}
var W=8,H=7,KX=3,KY=2,KILIT=18,ad=['fox','duck','frog','owl','hedgehog','bunny'],re=['#ff8a4c','#ffd23f','#7ed957','#6f9bff','#c77dff','#ff9ec4'];
var th=b1('.sn-h'),kf=b1('.sn-kf'),sy=b1('.sn-kf b'),fr=b1('.sn-f'),st=b1('.sn-s'),wn=b1('.sn-w'),kr=q('.sn-k'),IM=fr.getAttribute('src').replace(/[^/]+$/,''),az=matchMedia('(prefers-reduced-motion:reduce)').matches;
var ta=[],ka=[],hu=[],sec=0,kul={},kil,mes=0,hed=-1,bz,dok=0,sur=0,ilk=-1,dkn=+matchMedia('(pointer:coarse)').matches;
function tr(){return document.documentElement.lang=='tr'}function kaf(x,y){return x>=KX&&x<KX+2&&y>=KY&&y<KY+2}function ic(x,y){return x>=0&&y>=0&&x<W&&y<H}
for(var y=0;y<H;y++)for(var x=0;x<W;x++){var u=document.createElement('u');u.style.transform='translate('+x*100+'%,'+y*100+'%)';th.insertBefore(u,kf);hu.push(u)}
function koy(e,x,y){e.style.transform='translate('+x*100+'%,'+y*100+'%)'}
function yeni(c,x,y){var e=document.createElement('i');e.style.backgroundImage='url('+IM+'t-'+ad[c]+'.webp)';koy(e,x,y);th.insertBefore(e,kf);return{c:c,e:e}}
function renk(x,y){var c,n=0;do{c=Math.floor(Math.random()*6)}while(n++<30&&((ta[y*W+x-1]&&ta[y*W+x-2]&&x>1&&ta[y*W+x-1].c==c&&ta[y*W+x-2].c==c)||(y>1&&ta[(y-1)*W+x]&&ta[(y-2)*W+x]&&ta[(y-1)*W+x].c==c&&ta[(y-2)*W+x].c==c)||(x&&y&&ta[y*W+x-1]&&ta[(y-1)*W+x]&&ta[(y-1)*W+x-1]&&ta[y*W+x-1].c==c&&ta[(y-1)*W+x].c==c&&ta[(y-1)*W+x-1].c==c)));return c}
// Güçlerin alanı ve kilit sayısı oyundaki kuralla aynı: değen her kafes karesi ve kafese komşu her silinen taş bir kilit
function alan(h,i){var cx=i%W,cy=(i-cx)/W,o=[],d,a;function p(x,y){if(ic(x,y)&&o.indexOf(y*W+x)<0)o.push(y*W+x)}
if(h==0)for(d=0;d<W;d++)p(d,cy);if(h==1)for(d=-1;d<2;d++)for(a=-1;a<2;a++)p(cx+a,cy+d);if(h==2)for(d=0;d<H;d++)p(cx,d);
if(h==3){if(!ta[i])return o;ta.forEach(function(t,k){if(t&&t.c==ta[i].c)o.push(k)})}if(h==4)for(d=-2;d<3;d++){p(cx+d,cy);p(cx,cy+d)}if(h==5)for(d=0;d<W;d++){p(cx+d,cy+d);p(cx-d,cy-d);p(cx+d,cy-d);p(cx-d,cy+d)}return o}
function kom(k){var x=k%W,y=(k-x)/W;return kaf(x-1,y)||kaf(x+1,y)||kaf(x,y-1)||kaf(x,y+1)}
function vur(o){return o.reduce(function(s,k){var x=k%W;return s+(kaf(x,(k-x)/W)||kom(k)?1:0)},0)}
function iyi(h){var e=-1,b=-1;for(var i=0;i<W*H;i++){var v=vur(alan(h,i));if(v>b){b=v;e=i}}return e}
function goster(i){hed=i;var o=i<0?[]:alan(sec,i),n=vur(o);th.style.setProperty('--h',re[sec]);hu.forEach(function(u,k){u.classList.toggle('is',o.indexOf(k)>=0)});kf.classList.toggle('is',o.some(function(k){return kaf(k%W,(k-k%W)/W)}));
if(i>=0&&sec==3&&!o.length)yaz(tr()?'Baykuş için bir hayvan seçin':'Pick an animal for the Owl');else if(i>=0)yaz(tr()?(n?['Tıklayın: ','Parlayan yere dokunun: ','Enter’a basın: '][dkn]+n+' kilit kırılır':'Buradan kafese ulaşmıyor'):(n?['Click: ','Tap the glow: ','Press Enter: '][dkn]+kl(n)+(n>1?' break':' breaks'):'This misses the cage'))}
function yaz(m){st.textContent=m}function kl(n){return n+' lock'+(n==1?'':'s')}
function kalan(){yaz(tr()?kil+' kilit kaldı':kl(kil)+' left')}
function sech(h,s){sec=h;kr.forEach(function(k,i){k.setAttribute('aria-pressed',i==h);k.disabled=!!kul[i]});if(s!==0)goster(iyi(h))}
function patlat(o){var n=vur(o),v=0;o.forEach(function(k){if(ta[k]){var e=ta[k].e;e.classList.add('cik');ta[k]=null;setTimeout(function(){e.remove()},240)}});if(n){kil=Math.max(0,kil-n);sy.textContent=kil;kf.classList.remove('sal');void kf.offsetWidth;kf.classList.add('sal');if(kil<=KILIT/2)fr.src=IM+'cage_cracked.webp'}return n}
function dus(){for(var x=0;x<W;x++){var bol=x>=KX&&x<KX+2?[[KY+2,H-1],[0,KY-1]]:[[0,H-1]];bol.forEach(function(b){var y,yz=b[1],ek=0;for(y=b[1];y>=b[0];y--){var t=ta[y*W+x];if(t){if(yz!=y){ta[yz*W+x]=t;ta[y*W+x]=null;koy(t.e,x,yz)}yz--}}
for(y=yz;y>=b[0];y--){ek++;(function(y,ek){var n=yeni(Math.floor(Math.random()*6),x,b[0]?y:y-(yz-b[0]+1));if(b[0])n.e.classList.add('yeni');ta[y*W+x]=n;void n.e.offsetWidth;n.e.classList.remove('yeni');koy(n.e,x,y)})(y,ek)}})}}
function esl(){var o={};function bak(k1,k2,k3){if(ta[k1]&&ta[k2]&&ta[k3]&&ta[k1].c==ta[k2].c&&ta[k2].c==ta[k3].c)o[k1]=o[k2]=o[k3]=1}for(var y=0;y<H;y++)for(var x=0;x<W;x++){var k=y*W+x;if(x<W-2)bak(k,k+1,k+2);if(y<H-2)bak(k,k+W,k+2*W);if(x<W-1&&y<H-1){var ks=[k,k+1,k+W,k+W+1];if(ks.every(function(j){return ta[k]&&ta[j]&&ta[j].c==ta[k].c}))ks.forEach(function(j){o[j]=1})}}return Object.keys(o).map(Number)}
// İlk eşleşme kontrolü: kafes karesi değil, yalnız komşu taş sayılır
function sirala(){setTimeout(function(){dus();setTimeout(function(){var o=esl();if(o.length&&kil>0){if(patlat(o))kalan();sirala()}else bitir()},az?0:360)},az?0:240)}
function bitir(){if(kil<=0){kf.classList.add('ac');yaz(tr()?'Yavru Kurbağa kurtuldu!':'Baby Frog is free!');st.classList.add('gz');setTimeout(function(){var od=document.activeElement;od=od==th||od==document.body;th.inert=true;wn.hidden=false;if(od)b1('.sn-q').focus({preventScroll:true})},az?0:420);return}
mes=0;var k,h=-1;for(k=1;k<=6;k++)if(!kul[(sec+k)%6]){h=(sec+k)%6;break}if(h<0){kul={};h=0;yaz(tr()?kil+' kilit kaldı, hayvanlar yine hazır':kl(kil)+' left, everyone is ready again')}sech(h,0);clearTimeout(bz);bz=setTimeout(function(){if(!mes)goster(iyi(sec))},900)}
function at(i){if(mes||i<0)return;var o=alan(sec,i);if(!o.length)return;clearTimeout(bz);mes=1;kul[sec]=1;goster(-1);var a=document.createElement('div');a.className='sn-at';a.innerHTML='<img alt="" src="'+IM+'h-'+ad[sec]+'.webp">';a.style.left=(i%W+.5)*12.5+'%';a.style.top=((i-i%W)/W+.5)*100/H+'%';th.appendChild(a);kr[sec].disabled=true;
setTimeout(function(){a.remove()},640);setTimeout(function(){var n=patlat(o);yaz(!n?(tr()?'Kafesi ıskaladınız. '+kil+' kilit kaldı.':'That missed. '+kl(kil)+' left.'):tr()?n+' kilit kırıldı, '+kil+' kaldı':kl(n)+' broken, '+kil+' left');setTimeout(sirala,az?700:0)},az?0:260)}
function yer(e){var r=th.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);return ic(x,y)?y*W+x:-1}
th.addEventListener('pointermove',function(e){if(mes||(e.pointerType!='mouse'&&!dok))return;clearTimeout(bz);var i=yer(e);if(e.pointerType=='mouse')dkn=0;else if(i==ilk)return;else ilk=-2;if(i!=hed&&i>=0){goster(i);sur=1}});
// Dokunmatik: ışığın dışına dokunmak nişanı taşır; ışığa dokunmak ya da sürükleyip bırakmak gücü kullanır
th.addEventListener('pointerdown',function(e){if(mes||e.button)return;dok=1;clearTimeout(bz);dkn=+(e.pointerType!='mouse');var i=ilk=yer(e);sur=!dkn||(hed>=0&&alan(sec,hed).indexOf(i)>=0);if(!dkn||!sur)goster(i)});
th.addEventListener('pointerup',function(e){if(!dok)return;dok=0;if(sur&&yer(e)>=0)at(hed)});
th.addEventListener('pointercancel',function(){dok=0;if(!mes)goster(iyi(sec))});
th.addEventListener('pointerleave',function(e){if(e.pointerType!='mouse')return;dok=0;if(!mes)goster(iyi(sec))});
th.addEventListener('keydown',function(e){var d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-W,ArrowDown:W}[e.key];if(d){e.preventDefault();if(mes)return;dkn=2;clearTimeout(bz);var h=hed<0?iyi(sec):hed,x=h%W;if((d==-1&&!x)||(d==1&&x==W-1)||h+d<0||h+d>=W*H)return;goster(h+d)}else if(e.key=='Enter'||e.key==' '){e.preventDefault();at(hed)}});
kr.forEach(function(k,i){k.onclick=function(){if(mes||kul[i])return;clearTimeout(bz);sech(i);var t=b1('.sn-t');if(innerWidth<=1000&&t.getBoundingClientRect().top<0)t.scrollIntoView({behavior:az?'auto':'smooth'})}});
function kur(){ta.forEach(function(t){if(t)t.e.remove()});ta=[];for(var y=0;y<H;y++)for(var x=0;x<W;x++)ta.push(null);for(y=0;y<H;y++)for(x=0;x<W;x++)if(!kaf(x,y))ta[y*W+x]=yeni(renk(x,y),x,y);kil=KILIT;sy.textContent=kil;fr.src=IM+'cage.webp';kf.classList.remove('ac','sal');st.classList.remove('gz');wn.hidden=true;th.inert=false;kul={};mes=0;sech(0)}
kur();b1('.sn-r').onclick=function(){kur();th.focus({preventScroll:true})};
document.getElementById('lg').addEventListener('click',function(){if(!mes&&kil>0)goster(hed<0?iyi(sec):hed)});
['cage_cracked'].concat(ad.map(function(a){return 'h-'+a})).forEach(function(n){new Image().src=IM+n+'.webp'});
// Bahçeler: seçilen bahçe bütün sayfanın gecesini boyar
var sa=b1('.sn-a'),bg=b1('.sn-a0'),es=b1('.sn-a1'),v1=b1('.sn-v1'),v2=b1('.sn-v2'),no=0,once=null,son=q('.sn-l button')[0],yv={moonlit:['fox','bunny'],mooncap:['hedgehog','frog'],frost:['owl','duck'],acorn:['fox','hedgehog'],falls:['frog','duck'],summit:['owl','bunny']};
function sec1(k){return IM+'b-'+k+'-600.webp 600w, '+IM+'b-'+k+'-900.webp 900w'}
function secili(b){q('.sn-l button').forEach(function(o){o.setAttribute('aria-pressed',o==b)});document.documentElement.style.setProperty('--n',b.dataset.c)}
q('.sn-l button').forEach(function(b){b.onclick=function(){var k=b.dataset.b,n=++no,a=new Image(),c=new Image(),kalan=2,bk;secili(b);if(once)once();bk=setTimeout(function(){sa.classList.add('bek')},250);
once=function(){clearTimeout(bk);sa.classList.remove('bek');a.onload=a.onerror=c.onload=c.onerror=null;a.srcset='';c.src='';once=null};
function ol(){if(n==no){once();no++;secili(son)}}
function hz(){if(--kalan||n!=no)return;clearTimeout(bk);once=null;son=b;sa.classList.remove('bek');sa.classList.add('gec');setTimeout(function(){if(n!=no)return;bg.srcset=sec1(k);es.src=IM+'e-'+k+'.webp';v1.src=IM+'h-'+yv[k][0]+'.webp';v2.src=IM+'h-'+yv[k][1]+'.webp';sa.className='sn-a gec '+k;bg.decode().catch(function(){}).then(function(){if(n!=no)return;sa.classList.remove('gec');sa.classList.add('gor')})},az?0:260)}
a.sizes=bg.sizes;a.onload=c.onload=hz;a.onerror=c.onerror=ol;a.srcset=sec1(k);c.src=IM+'e-'+k+'.webp'}});
new IntersectionObserver(function(E,o){if(E[0].isIntersecting){o.disconnect();sa.classList.add('gor')}},{threshold:.5}).observe(sa);
b1('.sn-q').onclick=function(e){yv.moonlit=['frog','bunny'];if(sa.classList.contains('moonlit'))v1.src=IM+'h-frog.webp';else q('.sn-l button')[0].click();if(innerWidth<=760)q('.sn-l button')[0].focus({preventScroll:true});if(innerWidth<=760){e.preventDefault();b1('.sn-b').scrollIntoView({behavior:az?'auto':'smooth'})}};
})();
