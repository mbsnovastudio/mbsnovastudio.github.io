/* Puffy Pals sayfası: rüzgâr bulmacası (oyunun kendi kuralı ve üç gerçek bölümü) ve gökyüzü adaları */
(function(){var I='/assets/img/puffy-pals/',$=function(s){return document.querySelector(s)},A=function(s,k){return [].slice.call((k||document).querySelectorAll(s))};
var h=$('.pu-h'),st=$('.pu-s'),wn=$('.pu-w'),R=document.documentElement;if(!h)return;
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function T(e,t){return R.lang=='tr'?t:e}
// s: satırlar, h: bal, n: yuvalar [renk,x,y,kaç pal], p: en az hamle. Büyük harf = uykucu
var B=[{s:['r...','.#..','..b.','.#b.','..r.'],n:[['r',1,0,2],['b',3,2,2]],p:3,r:{r:'red',b:'blue'},m:matchMedia('(hover:hover) and (pointer:fine)').matches?['Drag right to start','Başlamak için sağa sürükleyin']:['Swipe right to start','Başlamak için sağa kaydırın']},
{s:['.....','....b','.....','....b','.#...','r....'],h:[[4,0],[2,1]],n:[['r',2,4,1],['b',2,0,2]],p:4,r:{r:'purple',b:'green'},m:['A pal that slides into honey sticks until the next gust','Bala giren pal yapışır, sonraki rüzgârda yoluna devam eder']},
{s:['.....','.Rrb.','.....','.#...','.....','...b.'],n:[['r',0,1,1],['r',0,5,1],['b',3,3,1],['b',1,5,1]],p:4,r:{r:'blue',b:'yellow'},m:['The sleepy pal ignores the wind. Bump into it to wake it up','Uykucu pal rüzgârda kıpırdamaz. Çarpan bir pal onu uyandırır']}];
var D={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]},no=0,b,W,H,kaya,bal,z,gec,msg,el=[],nel=[],bitti=[],mes=0,sira=null,kl=0;
function kop(s){return {p:s.p.map(function(q){return q&&{c:q.c,x:q.x,y:q.y,u:q.u}}),k:s.k.slice()}}
// Tek esinti: rüzgâr yönünde en öndeki pal önce kayar; kaya, kenar, pal ya da başka renkte yuva durdurur
function es(s,d){var v=D[d],q=kop(s),har=[],uy=[];
q.p.map(function(p,i){return i}).filter(function(i){return q.p[i]}).sort(function(a,c){return (q.p[c].x*v[0]+q.p[c].y*v[1])-(q.p[a].x*v[0]+q.p[a].y*v[1])}).forEach(function(i){var p=q.p[i],x=p.x,y=p.y,yv=-1;if(p.u||uy.indexOf(i)>=0)return;
for(;;){var a=x+v[0],c=y+v[1];if(a<0||c<0||a>=W||c>=H||kaya[a+','+c])break;
var o=-1;q.p.forEach(function(t,j){if(t&&j!=i&&t.x==a&&t.y==c)o=j});if(o>=0){if(q.p[o].u){q.p[o].u=0;uy.push(o)}break}
var k=-1;b.n.forEach(function(n,j){if(n[1]==a&&n[2]==c&&q.k[j]>0)k=j});if(k>=0){if(b.n[k][0]==p.c){q.k[k]--;yv=k;x=a;y=c}break}
x=a;y=c;if(bal[x+','+y])break}
var m=Math.abs(x-p.x)+Math.abs(y-p.y);if(m)har.push({i:i,x:x,y:y,m:m,yv:yv});p.x=x;p.y=y;if(yv>=0)q.p[i]=null});
return {s:q,har:har,uy:uy}}
function kalan(s){return s.p.filter(Boolean).length}
function yaz(s){return s.p.map(function(p){return p?p.c+p.x+p.y+(p.u||''):'-'}).join()+s.k}
// En kısa yol: ipucu ve "buradan çıkış yok" uyarısı için
function yol(s){var g={},kt=[[s,'']];g[yaz(s)]=1;while(kt.length){var yn=[];for(var i=0;i<kt.length;i++){if(!kalan(kt[i][0]))return kt[i][1];for(var d in D){var e=es(kt[i][0],d);if(!e.har.length)continue;var a=yaz(e.s);if(g[a])continue;g[a]=1;yn.push([e.s,kt[i][1]+d])}}kt=yn}return null}
function koy(e,x,y){e.style.transform='translate('+x*100+'%,'+y*100+'%)'}
// Renk simgeleri: oyunun ayarındaki şekillerin aynısı
var SM={red:'<circle cx="12" cy="12" r="6"/>',blue:'<path d="M7 7h10v10H7z"/>',green:'<path d="M12 6l6 10.5H6z"/>',purple:'<path d="M12 5l7 7-7 7-7-7z"/>',yellow:'<path d="M12 5l6 10H6zM12 19L6 9h12z"/>'};
function sm(e,r){e.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#332e59"/><g fill="#fff">'+SM[r]+'</g></svg>');return e}
function yap(t,c,x,y,g){var e=document.createElement('i');e.className=c;if(g)e.innerHTML='<img src="'+I+g+'.webp" alt="" draggable="false">';koy(e,x,y);h.appendChild(e);return e}
function kur(i){clearTimeout(mes);mes=0;sira=null;no=i;b=B[i];W=b.s[0].length;H=b.s.length;kaya={};bal={};z={p:[],k:b.n.map(function(n){return n[3]})};gec=[];h.innerHTML='';h.style.setProperty('--w',W);h.style.setProperty('--h',H);wn.hidden=true;$('.pu-k').inert=false;
(b.h||[]).forEach(function(q){bal[q]=1});
for(var y=0;y<H;y++)for(var x=0;x<W;x++){var c=b.s[y][x];yap(0,'pu-zex',x,y,'floor');if(bal[x+','+y])yap(0,'pu-bax',x,y,'honey');if(c=='#'){kaya[x+','+y]=1;yap(0,'pu-kyx',x,y,'rock')}else if(c!='.')z.p.push({c:c.toLowerCase(),x:x,y:y,u:c<'a'?1:0})}
nel=b.n.map(function(n){var e=yap(0,'pu-yux',n[1],n[2],'n-'+b.r[n[0]]);sm(e,b.r[n[0]]).insertAdjacentHTML('beforeend','<em>'+n[3]+'</em>');return e});
el=z.p.map(function(p){return sm(yap(0,'pu-plx',p.x,p.y,'p-'+b.r[p.c]+(p.u?'-sleep':'-idle')),b.r[p.c])});
var r=document.createElement('u');r.className='pu-rzx';r.innerHTML='<s></s><s></s><s></s><s></s><s></s>';h.appendChild(r);
if(i==0&&!bitti[0]){var j=document.createElement('u');j.className='pu-elx';h.appendChild(j)}
A('.pu-b button').forEach(function(q,k){q.setAttribute('aria-pressed',k==i)});soyle(b.m);dugme()}
function soyle(m){msg=m;st.classList.toggle('giz',m[0]=='All home!');st.textContent=T(m[0],m[1])}
var AD={red:['red','kırmızı'],blue:['blue','mavi'],green:['green','yeşil'],purple:['purple','mor'],yellow:['yellow','sarı']};
function oku(){var t=R.lang=='tr'?1:0,a=[];function yer(x,y,n){a.push((t?(y+1)+'. satır '+(x+1)+'. sütun: ':'row '+(y+1)+', column '+(x+1)+': ')+n)}
z.p.forEach(function(p){if(p)yer(p.x,p.y,(p.u?(t?'uykucu ':'sleepy '):'')+AD[b.r[p.c]][t]+' pal')});b.n.forEach(function(n,i){if(z.k[i])yer(n[1],n[2],AD[b.r[n[0]]][t]+(t?' yuva, '+z.k[i]+' boş yer':' nest, room for '+z.k[i]))});
Object.keys(kaya).forEach(function(q){q=q.split(',');yer(+q[0],+q[1],t?'kaya':'rock')});Object.keys(bal).forEach(function(q){q=q.split(',');yer(+q[0],+q[1],t?'bal':'honey')});
$('#pu-oku').textContent=(t?W+' sütun, '+H+' satır. ':W+' columns, '+H+' rows. ')+a.join('; ')+'.'}
function dugme(){oku();$('[data-a=geri]').disabled=!gec.length;$('[data-a=bas]').disabled=!gec.length}
function ciz(){z.p.forEach(function(p,i){var e=el[i];e.style.transitionDuration='.2s';if(p){koy(e,p.x,p.y);e.className='pu-plx';e.firstChild.src=I+'p-'+b.r[p.c]+(p.u?'-sleep':'-idle')+'.webp'}else e.className='pu-plx git'});z.k.forEach(yuva)}
function yuva(k,j){nel[j].lastChild.textContent=k;nel[j].classList.toggle('dol',!k)}
function durum(){var n=kalan(z),m=gec.length;if(!n){sira=null;return bit()}if(!yol(z))soyle(['No way out from here. Try undo!','Buradan çıkış yok. Geri almayı deneyin!']);else soyle([m+(m>1?' gusts, ':' gust, ')+n+(n>1?' pals to go':' pal to go'),m+' esinti, '+n+' pal kaldı'])}
function estir(d,kb){if(!wn.hidden||!kalan(z)&&!mes)return;kl=kb;if(mes){sira=d;return}var i=h.querySelector('.pu-elx');if(i)i.remove();A('.pu-isa').forEach(function(q){q.classList.remove('pu-isa')});
var e=es(z,d),r=h.querySelector('.pu-rzx');r.className='pu-rzx';void r.offsetWidth;r.className='pu-rzx '+d;h.dataset.ak=1;
if(!e.har.length){h.classList.remove('sar');void h.offsetWidth;h.classList.add('sar');soyle(['Nobody can move that way','O yöne kimse kayamıyor']);return}
gec.push(z);z=e.s;dugme();var son=0;
e.har.forEach(function(q){var p=el[q.i],s=calm?0:90+q.m*70;son=Math.max(son,s);p.style.transitionDuration=s+'ms';koy(p,q.x,q.y);p.className='pu-plx ucar '+d;p.firstChild.src=I+p.firstChild.getAttribute('src').replace(I,'').replace('-sleep','-idle');
setTimeout(function(){if(z!==e.s&&gec.indexOf(e.s)<0)return;p.className='pu-plx dur '+d;if(q.yv>=0){p.firstChild.src=p.firstChild.src.replace('-idle','-happy');p.className='pu-plx gir';yuva(e.s.k[q.yv],q.yv)}},s)});
mes=setTimeout(function(){mes=0;e.uy.forEach(function(i){if(z.p[i]){el[i].firstChild.src=I+'p-'+b.r[z.p[i].c]+'-idle.webp';el[i].className='pu-plx uyan'}});durum();if(sira){var s=sira;sira=null;estir(s,kl)}},son+(calm?0:40))}
function bit(){var m=gec.length,iyi=m<=b.p;bitti[no]=1;delete h.dataset.ak;$('.pu-k').inert=true;A('.pu-b button')[no].classList.add('tm');A('.pu-b button')[no].querySelector('.pu-gz').hidden=false;
soyle(['All home!','Hepsi yuvada!']);
var y=iyi?3:m<=b.p+1?2:1;wn.dataset.y=y;wn.querySelector('p').innerHTML='<span lang="en">'+(iyi?m+' gusts, the best there is.':m+' gusts. Can you do it in '+b.p+'?')+'</span><span lang="tr">'+(iyi?m+' esinti, bundan iyisi yok.':m+' esinti sürdü. '+b.p+' esintide olur mu?')+'</span>';
var sn=no==2;wn.querySelector('button.pu-q').hidden=sn;wn.querySelector('.pu-mg').hidden=!sn;wn.classList.toggle('pu-sn',sn);
setTimeout(function(){if(kalan(z))return;wn.hidden=false;if(kl)wn.querySelector(no==2?'.pu-mg a':'.pu-q').focus({preventScroll:true})},calm?0:620)}
A('.pu-ok').forEach(function(q){q.onclick=function(e){estir(q.dataset.d,e.detail==0)}});
$('[data-a=geri]').onclick=function(){if(mes||!gec.length||!wn.hidden)return;z=gec.pop();ciz();dugme();gec.length?durum():soyle(b.m)};
$('[data-a=bas]').onclick=function(){if(wn.hidden&&!mes)kur(no)};
$('[data-a=simge]').onclick=function(){var a=h.toggleAttribute('data-sm');this.setAttribute('aria-pressed',a)};
$('[data-a=ipucu]').onclick=function(){if(mes||!wn.hidden)return;var y=yol(z);if(!y)return durum();var q=$('.pu-ok[data-d='+y[0]+']');A('.pu-isa').forEach(function(k){k.classList.remove('pu-isa')});q.classList.add('pu-isa');var a={L:['Blow left','Sola estirin'],R:['Blow right','Sağa estirin'],U:['Blow up','Yukarı estirin'],D:['Blow down','Aşağı estirin']};soyle(a[y[0]])};
wn.querySelector('button.pu-q').onclick=function(){kur(no+1);h.dataset.ak=1;h.focus({preventScroll:true})};wn.querySelector('button.pu-r').onclick=function(){kur(no);h.dataset.ak=1;h.focus({preventScroll:true})};
A('.pu-b button').forEach(function(q,i){q.onclick=function(){kur(i);h.dataset.ak=1}});
$('.pu-o').onkeydown=function(e){if(!wn.hidden)return;var d={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(d&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();if(!e.repeat)estir(d,1)}};
// Parmak: oyun başlamadan dikey hareket sayfayı kaydırır; ilk esintiden sonra dört yön de rüzgâra gider
var bx,by,on=0;h.onpointerdown=function(e){if(e.button)return;bx=e.clientX;by=e.clientY;on=1;if(e.pointerType=='mouse')h.setPointerCapture(e.pointerId)};
h.onpointermove=function(e){if(!on)return;var x=e.clientX-bx,y=e.clientY-by;if(Math.max(Math.abs(x),Math.abs(y))<22)return;on=0;if(e.pointerType!='mouse'&&!h.dataset.ak&&Math.abs(y)>Math.abs(x))return;estir(Math.abs(x)>Math.abs(y)?(x>0?'R':'L'):(y>0?'D':'U'),0)};h.onpointerup=h.onpointercancel=function(){on=0};
new IntersectionObserver(function(E){if(!E[0].isIntersecting)delete h.dataset.ak}).observe(h);
kur(0);
// Adalar: seçilen ada açılır, gökyüzü değişir, albüm kartı altına döner
var sc=$('.pu-a'),L=$('.pu-l'),ad=A('.pu-i');
function ada(q){ad.forEach(function(k){var a=k==q;k.classList.toggle('ac',a);k.setAttribute('aria-pressed',a)});sc.style.setProperty('--sk',q.dataset.c);sc.classList.toggle('pu-gece',q.hasAttribute('data-g'))}
ad.forEach(function(q){q.onclick=function(){ada(q);if(L.scrollWidth>L.clientWidth+4)L.scrollTo({left:q.offsetLeft-(L.clientWidth-q.offsetWidth)/2,behavior:calm?'auto':'smooth'})}});ada(ad[0]);
var bk;L.onscroll=function(){if(L.scrollWidth<=L.clientWidth+4||innerWidth>760)return;clearTimeout(bk);bk=setTimeout(function(){var o=L.scrollLeft+L.clientWidth/2,y=ad.slice().sort(function(a,c){return Math.abs(a.offsetLeft+a.offsetWidth/2-o)-Math.abs(c.offsetLeft+c.offsetWidth/2-o)})[0];if(!y.classList.contains('ac'))ada(y)},90)};
var gi=new IntersectionObserver(function(E){if(E[0].isIntersecting){sc.classList.add('gor');gi.disconnect()}},{threshold:.35});gi.observe(L);
document.getElementById('lg').addEventListener('click',function(){setTimeout(function(){soyle(msg);oku()})});
})();
