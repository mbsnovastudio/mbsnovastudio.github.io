/* Nookworks sayfası: oyunun kendi kuralıyla oynanan üç tahta ve makine rafı.
   Değerler 0.5.0 sürümünün (Spark 6, Lens 1, Crossroad 2, Gear komşuyu bir kez daha çalıştırır); oyun sürümü değişince DEG ile birlikte hedefler de yenilenir. */
(function(){var I='/assets/img/nookworks/',$=function(s){return document.querySelector(s)},A=function(s,k){return [].slice.call((k||document).querySelectorAll(s))};
var DEG={spark:6,lens:1,crossroad:2};
var SH={i2h:[[0,0],[1,0]],i3h:[[0,0],[1,0],[2,0]],i4h:[[0,0],[1,0],[2,0],[3,0]],i2v:[[0,0],[0,1]],c3b:[[0,0],[1,0],[1,1]]};
// Kural: F 64 kare (renk ya da 0), T biriken, G makineler {k,x,y}, ok oklu çizgiler (r5, c4). null = sığmıyor
function kural(F,T,G,ok,p,x,y,c){var B=F.slice(),i,j,R=[],C=[];
for(i=0;i<SH[p].length;i++){var a=x+SH[p][i][0],d=y+SH[p][i][1];if(a<0||d<0||a>7||d>7||B[d*8+a])return null;B[d*8+a]=c||'o'}
for(i=0;i<8;i++){var r=1,s=1;for(j=0;j<8;j++){if(!B[i*8+j])r=0;if(!B[j*8+i])s=0}if(r)R.push(i);if(s)C.push(i)}
var n=R.length+C.length,o={B:B,F:B,T:T,S:0,R:R,C:C,n:n,t:0,f:[],ok:[]};if(!n)return o;
var taban=10*n+5*n*(n-1)/2,ek=0,kat=1,f=G.map(function(g){return (R.indexOf(g.y)>=0?1:0)+(C.indexOf(g.x)>=0?1:0)}),e=G.map(function(){return 0});
G.forEach(function(g,i){if(g.k=='gear'&&f[i])G.forEach(function(q,j){if(q.k!='gear'&&Math.abs(q.x-g.x)+Math.abs(q.y-g.y)==1)e[j]=1})});
G.forEach(function(g,i){var k=f[i]+e[i],v='';if(!k)return;
if(g.k=='spark'){ek+=DEG.spark*k;v='+'+DEG.spark*k}
if(g.k=='lens'){kat+=DEG.lens*k;v='+'+DEG.lens*k+'×'}
if(g.k=='crossroad'){var u=0;for(var q=0;q<8;q++){if(R.indexOf(g.y)>=0&&q!=g.y&&B[q*8+g.x])u++;if(C.indexOf(g.x)>=0&&q!=g.x&&B[g.y*8+q])u++}ek+=DEG.crossroad*u;v='+'+DEG.crossroad*u}
o.f.push({i:i,n:k,e:e[i],v:v})});
o.t=(taban+ek)*kat;o.a=[taban,ek,kat];
o.F=B.map(function(b,i){return R.indexOf(i>>3)>=0||C.indexOf(i%8)>=0?0:b});
R.forEach(function(q){if(ok.indexOf('r'+q)>=0)o.ok.push('r'+q)});C.forEach(function(q){if(ok.indexOf('c'+q)>=0)o.ok.push('c'+q)});
if(o.ok.length){o.S=T+o.t;o.T=0}else o.T=T+o.t;return o}
// Kalan parçalarla hedefe giden ilk yol
function yol(z,b){var P=[];z.P.forEach(function(p,i){if(p)P.push(i)});if(z.S>=b.h)return [];
for(var k=0;k<P.length;k++)for(var y=0;y<8;y++)for(var x=0;x<8;x++){var r=kural(z.F,z.T,z.G,b.ok,z.P[P[k]],x,y);if(!r)continue;var q={F:r.F,T:r.T,S:z.S+r.S,G:z.G,P:z.P.slice()};q.P[P[k]]=null;var d=q.S>=b.h?[]:yol(q,b);if(d)return [[P[k],x,y]].concat(d)}return null}
// s satırlar, ok oklar, t parçalar [ad, renk], g seçilecek makineler, G kurulu makineler, h hedef, y makine için çözüm kareleri
var KL=typeof matchMedia!='undefined'&&matchMedia('(hover:hover) and (pointer:fine)').matches;
var B=[{s:['........','........','ooo..rrr','........','........','bbgg...g','..o.....','.oo.....'],ok:['r5'],t:[['i2h','p'],['i3h','t']],h:20,m:['Fill the row without an arrow first. Its points are saved.','Önce oksuz satırı doldurun. Puanı birikir.']},
{s:['....r...','........','........','bbb..ggo','........','....o...','.g..o...','.gg.o...'],ok:['c4'],t:[['i2v','t'],['c3b','p']],g:['spark','lens','crossroad'],h:52,y:{lens:[[4,3]],crossroad:[[4,3]]},m:['Pick a gizmo and put it on the board','Bir makine seçin, tahtaya koyun']},
{s:['...r....','...r.p..','...o.pp.','rrr.....','ggg.gg..','...b....','.b.b..g.','.bbb.gg.'],ok:['r4','c6'],t:[['i4h','t'],['i2h','o'],['i2v','p']],G:[{k:'lens',x:3,y:3},{k:'spark',x:4,y:4}],g:['gear'],h:220,y:{gear:[[3,4],[4,3]]},m:['The Gear makes its neighbors fire once more. Find it a good spot','Dişli, yanındaki makineleri bir kez daha çalıştırır. Ona iyi bir yer bulun']}];
if(typeof module!='undefined'){module.exports={kural:kural,yol:yol,B:B,SH:SH};return}
var h=$('.nw-h'),st=$('.nw-s'),tp=$('.nw-tp'),wn=$('.nw-w'),R=document.documentElement;if(!h)return;
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,no=0,b,z,gec,sec=null,mes=0,kb=0,gx=3,gy=3,msg,an,sur=null,zs=[];
function T(e,t){return R.lang=='tr'?t:e}
var AD={spark:['Spark','Kıvılcım'],lens:['Lens','Mercek'],crossroad:['Crossroad','Kavşak'],gear:['Gear','Dişli']},
IS={spark:['Adds points','Puan ekler'],lens:['Boosts the move’s score','Hamle puanını artırır'],crossroad:['Counts the crossing line','Kesişen çizgiyi sayar'],gear:['Neighbors fire once more','Komşuları bir kez daha çalışır']};
function kop(z){return {F:z.F.slice(),T:z.T,S:z.S,G:z.G.slice(),P:z.P.slice(),g:z.g}}
function gor(n){return '<img src="'+I+n+'.webp" alt="" draggable="false">'}
function yer(e,x,y){e.style.left=x*12.5+'%';e.style.top=y*12.5+'%'}
function ek(c,x,y,g){var e=document.createElement('i');e.className=c;if(g)e.innerHTML=gor(g);yer(e,x,y);h.appendChild(e);return e}
function kur(i){zs.forEach(clearTimeout);zs=[];mes=0;sec=null;no=i;b=B[i];var F=[];b.s.forEach(function(s){for(var k=0;k<8;k++)F.push(s[k]=='.'?0:s[k])});
z={F:F,T:0,S:0,G:(b.G||[]).slice(),P:b.t.map(function(t){return t[0]}),g:b.g?1:0};gec=[];wn.hidden=true;st.style.visibility='';st.setAttribute('aria-live','polite');$('.nw-k').inert=tp.inert=false;$('.nw-hd').textContent=b.h;
A('.nw-b button').forEach(function(q,k){q.setAttribute('aria-pressed',k==i)});ciz();soyle(b.m)}
function soyle(m,c,g){if(!g)msg=m;an=m;st.textContent=T(m[0],m[1]);st.className='nw-s'+(c?' '+c:'')}
function say(){$('.nw-sc').textContent=z.S;$('.nw-dl').style.transform='scaleX('+Math.min(1,z.S/b.h)+')';$('.nw-br').textContent=z.T;$('.nw-bi').classList.toggle('var',z.T>0)}
function ciz(){h.innerHTML='';for(var i=0;i<64;i++){ek('nw-kr',i%8,i>>3);if(z.F[i])ek('nw-bl',i%8,i>>3,'b-'+z.F[i])}
b.ok.forEach(function(o){var e=ek('nw-ok '+o[0]+(z.G.length?'':''),o[0]=='r'?8:+o[1],o[0]=='r'?+o[1]:8,'ok-on');e.dataset.o=o});
z.G.forEach(function(g){ek('nw-mk',g.x,g.y,'g-'+g.k)});say();tepsi();dugme()}
function parca(p,c){var S=SH[p],w=0,q=0;S.forEach(function(s){w=Math.max(w,s[0]+1);q=Math.max(q,s[1]+1)});return '<span class="nw-pr" style="--w:'+w+';--q:'+q+'">'+S.map(function(s){return '<i style="left:'+s[0]/w*100+'%;top:'+s[1]/q*100+'%">'+gor('b-'+c)+'</i>'}).join('')+'</span>'}
var PA={i2h:['2 blocks side by side','yan yana 2 blok'],i3h:['3 blocks side by side','yan yana 3 blok'],i4h:['4 blocks side by side','yan yana 4 blok'],i2v:['2 blocks stacked','üst üste 2 blok'],c3b:['corner of 3 blocks','3 blokluk köşe']};
function notr(){soyle(z.g||!gec.length?b.m:b.g&&gec.length==1?KU:z.T?[z.T+' saved. A line with an arrow sends it all',z.T+' birikti. Oklu bir çizgi hepsini gönderir']:DV)}
function tepsi(){if(sur)sur();tp.innerHTML='';tp.className='nw-tp'+(z.g?' giz':'')+(z.g&&b.g.length==1?' tek':'');
(z.g?b.g:z.P).forEach(function(p,i){var e=document.createElement(p?'button':'span');e.className=z.g?'nw-kart':'nw-yv';if(p){e.type='button';e.dataset.i=i;e.setAttribute('aria-pressed',false);
if(z.g)e.innerHTML=gor('g-'+p)+'<b>'+T(AD[p][0],AD[p][1])+'</b><small>'+T(IS[p][0],IS[p][1])+'</small>';else{e.innerHTML=parca(p,b.t[i][1]);e.setAttribute('aria-label',T('Piece: ','Parça: ')+T(PA[p][0],PA[p][1]))}tut(e,i)}tp.appendChild(e)})}
function hucre(i){return z.g?[[0,0]]:SH[z.P[i]]}
function sig(i,x,y){if(z.g){if(x<0||y<0||x>7||y>7||z.G.some(function(g){return g.x==x&&g.y==y}))return 0;return z.G.filter(function(g){return g.x==x}).length<2&&z.G.filter(function(g){return g.y==y}).length<2}
return hucre(i).every(function(s){var a=x+s[0],c=y+s[1];return a>=0&&c>=0&&a<8&&c<8&&!z.F[c*8+a]})}
// Önizleme: parçanın düşeceği kareler, dolacak çizgiler ve hesabı
function onz(i,x,y){sil();var s=sig(i,x,y);hucre(i).forEach(function(c){var a=x+c[0],d=y+c[1];if(a>=0&&d>=0&&a<8&&d<8){var e=ek('nw-gl'+(s?'':' yok'),a,d,z.g?'g-'+b.g[i]:'b-'+b.t[i][1])}});
if(!s){soyle(msg);return 0}if(z.g){ek('nw-iz r',0,y);ek('nw-iz c',x,0);return 1}
var r=kural(z.F,z.T,z.G,b.ok,z.P[i],x,y,b.t[i][1]);if(r.n){r.R.forEach(function(q){ek('nw-iz r',0,q)});r.C.forEach(function(q){ek('nw-iz c',q,0)});soyle(hesap(r),'',1)}else soyle(['Drop it here','Buraya bırakın'],'',1);return 1}
function sil(){A('.nw-gl,.nw-iz,.nw-ip,.nw-il',h).forEach(function(e){e.remove()})}
function hesap(r){var a=r.a,s=a[1]?(a[2]>1?'('+a[0]+' + '+a[1]+')':a[0]+' + '+a[1]):''+a[0];if(a[2]>1)s+=' × '+a[2];if(a[1]||a[2]>1)s+=' = '+r.t;
return r.ok.length?[z.T?z.T+' saved + '+s+' → target':s+' → target',z.T?z.T+' biriken + '+s+' → hedef':s+' → hedef']:[s+' → saved',s+' → biriken']}
var KU=['Built. Now fill the lines that run through it','Kuruldu. Şimdi içinden geçen çizgileri doldurun'],DV=['Keep going. Full rows and columns clear','Devam edin. Dolan satır ve sütunlar temizlenir'];
// Azaltılmış harekette yalnız okuma süresi (k) kalır
function sonra(f,ms,k){zs.push(setTimeout(f,calm?k||0:ms))}
function koy(i,x,y){sil();if(mes)return;if(!sig(i,x,y)){h.classList.remove('sar');void h.offsetWidth;h.classList.add('sar');soyle(z.g?['That cell will not take it. Two gizmos per row and column at most','Bu kareye olmaz. Bir satırda ve sütunda en çok iki makine durur']:['It does not fit there','Oraya sığmıyor']);birak();return}
gec.push(kop(z));birak();
if(z.g){var k=b.g[i];z.G.push({k:k,x:x,y:y});z.g=0;ciz();var m=A('.nw-mk',h).pop();m.classList.add('kon');soyle(KU);if(kb)odak();return}
var c=b.t[i][1],r=kural(z.F,z.T,z.G,b.ok,z.P[i],x,y,c),z0=z,yeni=hucre(i).map(function(s){return (y+s[1])*8+x+s[0]});z=kop(z);z.F=r.B;z.P[i]=null;
var ts=z0.T;ciz();$('.nw-sc').textContent=z.S;yeni.forEach(function(q){var n=0;for(var k=0;k<q;k++)if(z.F[k])n++;A('.nw-bl',h)[n].classList.add('dus')});
if(!r.n){z.T=r.T;durum();if(kb&&wn.hidden)odak();return}
mes=1;tp.inert=true;$('.nw-k').inert=true;var pa=r.a.slice();r.a=[pa[0],0,1];r.t=pa[0];st.setAttribute('aria-live','off');soyle(hesapla(r,ts));
sonra(function(){r.R.forEach(function(q){ek('nw-is r',0,q)});r.C.forEach(function(q){ek('nw-is c',q,0)});
r.f.forEach(function(f,k){sonra(function(){var g=z.G[f.i],m=A('.nw-mk',h)[f.i];m.classList.add('cal');if(f.e)sonra(function(){m.classList.remove('cal');void m.offsetWidth;m.classList.add('cal')},420);if(f.v){var u=ek('nw-uc',g.x,g.y);u.textContent=f.v;if(g.k=='lens')r.a[2]+=parseInt(f.v,10);else r.a[1]+=+f.v;r.t=(r.a[0]+r.a[1])*r.a[2];soyle(hesapla(r,ts))}},220+k*480)});
var d=260+r.f.length*480+(r.f.length?260:0);
sonra(function(){A('.nw-bl',h).forEach(function(e){var x=Math.round(parseFloat(e.style.left)/12.5),y=Math.round(parseFloat(e.style.top)/12.5),s=r.R.indexOf(y)>=0,t=r.C.indexOf(x)>=0;if(s||t){e.style.setProperty('--d',(s?x:y)*28+'ms');e.classList.add('git')}});
r.ok.forEach(function(o){var e=h.querySelector('[data-o='+o+']');e.classList.add('at');});},d);
sonra(function(){st.setAttribute('aria-live','polite');z.F=r.F;z.T=r.T;z.S+=r.S;ciz();$(r.ok.length?'.nw-hu':'.nw-bi').classList.remove('par');void h.offsetWidth;$(r.ok.length?'.nw-hu':'.nw-bi').classList.add('par');if(r.ok.length){var o=r.ok[0],u=ek('nw-gd '+o[0],o[0]=='r'?6.6:+o[1],o[0]=='r'?+o[1]:6.9);u.textContent='+'+r.S}
mes=0;tp.inert=$('.nw-k').inert=false;durum(r);if(kb&&wn.hidden)odak()},d+560,1300)},150)}
function hesapla(r,ts){var t=z.T;z.T=ts;var m=hesap(r);z.T=t;return m}
function durum(r){dugme();if(z.S>=b.h)return bit(r);if(!z.P.some(Boolean)){soyle(['Out of pieces at '+z.S+' of '+b.h+'. Undo and try another way','Parçalar bitti: '+z.S+' / '+b.h+'. Geri alıp başka bir yol deneyin'],'uy');$('[data-a=geri]').classList.add('isa');return}
if(r)soyle(r.ok.length?['+'+r.S+' sent to the target','Hedefe +'+r.S+' gitti']:[z.T+' saved. A line with an arrow sends it all',z.T+' birikti. Oklu bir çizgi hepsini gönderir']);else soyle(DV)}
function bit(r){$('.nw-k').inert=tp.inert=true;var q=A('.nw-b button')[no];q.classList.add('tm');q.querySelector('.nw-gz').hidden=false;soyle(['Target reached!','Hedef tamam!']);var sn=no==2;
var y=[['You saved first, then sent it all in one go.','Önce biriktirdiniz, sonra hepsini birden gönderdiniz.'],['Both lines cross there, so your gizmo fired twice.','İki çizgi orada kesişiyor; makineniz iki kez çalıştı.'],['Three lines, three gizmos, one last piece.','Üç çizgi, üç makine, tek bir son parça.']][no];
wn.querySelector('b').textContent='+'+r.S;wn.querySelector('img').src=I+(no?'g-'+z.G[z.G.length-1].k:'ok-on')+'.webp';wn.querySelector('.nw-wp').innerHTML='<span lang="en">'+y[0]+'</span><span lang="tr">'+y[1]+'</span>';wn.querySelector('.nw-q').hidden=sn;wn.querySelector('.nw-mg').hidden=!sn;wn.classList.toggle('sn',sn);
sonra(function(){if(z.S<b.h)return;wn.hidden=false;st.style.visibility='hidden';if(kb)wn.querySelector(sn?'.nw-lr button':'.nw-q').focus({preventScroll:true})},900,500)}
function dugme(){oku();$('[data-a=geri]').classList.remove('isa');$('[data-a=geri]').disabled=$('[data-a=bas]').disabled=!gec.length}
function oku(){var t=R.lang=='tr',a=[];for(var y=0;y<8;y++){var d=[];for(var x=0;x<8;x++)if(z.F[y*8+x])d.push(x+1);if(d.length)a.push((t?(y+1)+(d.length>1?'. satırda dolu sütunlar: ':'. satırda dolu sütun: '):'row '+(y+1)+(d.length>1?' has blocks in columns ':' has a block in column '))+d.join(', '))}
z.G.forEach(function(g){a.push(T(AD[g.k][0]+' at row '+(g.y+1)+', column '+(g.x+1),AD[g.k][1]+' '+(g.y+1)+'. satır '+(g.x+1)+'. sütunda'))});b.ok.forEach(function(o){a.push(o[0]=='r'?T('arrow at the end of row ',''):T('arrow at the end of column ',''));a[a.length-1]+=(+o[1]+1)+(t?(o[0]=='r'?'. satırın':'. sütunun')+' sonunda ok':'')});
$('#nw-oku').textContent=T('8 by 8 board. Target: ','8’e 8 tahta. Hedef: ')+z.S+' / '+b.h+'. '+T('Saved: ','Biriken: ')+z.T+'. '+a.join('; ')+'.'}
// Seçim, sürükleme ve klavye aynı yoldan geçer
function secc(i){sec=i;A('button',tp).forEach(function(q){q.setAttribute('aria-pressed',+q.dataset.i===i)});h.classList.toggle('nw-tu',i!=null)}
function birak(){secc(null)}
function odak(){var q=tp.querySelector('button');if(q)q.focus({preventScroll:true})}
function kare(X,Y){var r=h.getBoundingClientRect();return [(X-r.left)/r.width*8,(Y-r.top)/r.height*8]}
function tut(e,i){var bas=null,g=null,son=null;function bitir(){bas=sur=null;if(g){g.remove();g=null;e.classList.remove('bos')}}function vaz(){if(!bas)return;bitir();sil();birak();notr()}
e.onpointerdown=function(v){if(v.button||mes||sur||!v.isPrimary)return;kb=0;sur=bitir;bas=[v.clientX,v.clientY,v.pointerType!='mouse'];son=null;e.setPointerCapture(v.pointerId)};
e.onpointermove=function(v){if(!bas)return;if(!g){if(Math.hypot(v.clientX-bas[0],v.clientY-bas[1])<8)return;secc(i);var c=h.getBoundingClientRect().width/8,H=hucre(i),w=0,q=0;H.forEach(function(s){w=Math.max(w,s[0]+1);q=Math.max(q,s[1]+1)});g=document.createElement('div');g.className='nw-el';g.style.width=w*c+'px';g.style.height=q*c+'px';g.innerHTML=z.g?gor('g-'+b.g[i]):parca(z.P[i],b.t[i][1]);g._=[w*c/2,q*c/2+(bas[2]?c*.9+q*c/2:0)];document.body.appendChild(g);e.classList.add('bos')}
var L=v.clientX-g._[0],U=v.clientY-g._[1];g.style.transform='translate('+L+'px,'+U+'px)';var k=kare(L,U),x=Math.round(k[0]),y=Math.round(k[1]),ic=k[0]>-.7&&k[1]>-.7&&k[0]<8&&k[1]<8,a=ic?x+','+y:'';if(son&&son.a==a)return;son={a:a,x:x,y:y};if(ic)son.s=onz(i,x,y);else{sil();soyle(msg)}};
e.onpointerup=function(v){if(!bas)return;var su=g;bitir();if(su){if(son&&son.a){if(son.s)koy(i,son.x,son.y);else{sil();birak();koy(i,son.x,son.y)}}else{sil();birak();notr()}e._s=1;setTimeout(function(){e._s=0},50)}};
e.onpointercancel=e.onlostpointercapture=vaz;
e.onclick=function(v){if(e._s||mes)return;if(sec===i){sil();birak();return notr()}secc(i);if(v.detail==0){kb=1;gx=gy=3;h.focus({preventScroll:true});onz(i,gx,gy);soyle(['Arrow keys move it, Enter drops it, Esc cancels','Ok tuşları taşır, Enter bırakır, Esc vazgeçer'])}else soyle(z.g?['Now tap a cell on the board','Şimdi tahtada bir kareye dokunun']:['Now tap where it should go','Şimdi gideceği yere dokunun'])}}
// Seçili parçayla tahtaya dokunma: dokunulan kareyi kaplayan, ortası ona en yakın yerleşim
function yakin(i,kx,ky){var H=hucre(i),x=Math.floor(kx),y=Math.floor(ky),e=null,mx=0,my=0;H.forEach(function(s){mx+=s[0]+.5;my+=s[1]+.5});mx/=H.length;my/=H.length;H.forEach(function(s){var a=x-s[0],c=y-s[1],d=Math.hypot(a+mx-kx,c+my-ky)+(sig(i,a,c)?0:50);if(!e||d<e[2])e=[a,c,d]});return e}
h.onclick=function(v){if(mes||sec==null||!wn.hidden)return;var k=kare(v.clientX,v.clientY),e=yakin(sec,Math.max(0,Math.min(7.99,k[0])),Math.max(0,Math.min(7.99,k[1])));koy(sec,e[0],e[1])};
h.onpointermove=function(v){if(v.pointerType!='mouse'||sec==null||mes||kb)return;var k=kare(v.clientX,v.clientY),e=yakin(sec,k[0],k[1]),a=e[0]+','+e[1];if(h._a!=a){h._a=a;onz(sec,e[0],e[1])}};h.onpointerleave=function(){h._a='';if(sec!=null&&!kb){sil();soyle(msg)}};
h.onkeydown=function(e){if(e.ctrlKey||e.altKey||e.metaKey||sec==null)return;var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();var H=hucre(sec),w=0,q=0;H.forEach(function(s){w=Math.max(w,s[0]);q=Math.max(q,s[1])});gx=Math.max(0,Math.min(7-w,gx+d[0]));gy=Math.max(0,Math.min(7-q,gy+d[1]));var ok=onz(sec,gx,gy),m=[T('Row ','')+(gy+1)+T(', column ','. satır ')+(gx+1)+T('','. sütun')];st.textContent=m[0]+(ok?(an==msg||an[0]=='Drop it here'?'':' · '+T(an[0],an[1])):T(', does not fit',', sığmıyor'))}
else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(!e.repeat){kb=1;koy(sec,gx,gy)}}else if(e.key=='Escape'){sil();birak();notr();odak()}};
$('[data-a=geri]').onclick=function(e){if(mes||!gec.length)return;kb=e.detail==0;sil();birak();z=gec.pop();ciz();soyle(gec.length||!z.g?['One step back','Bir adım geri alındı']:b.m);if(kb&&!gec.length)odak()};
$('[data-a=bas]').onclick=function(e){if(mes)return;kb=e.detail==0;kur(no);odakT()};
$('[data-a=ipucu]').onclick=function(){if(mes||!wn.hidden)return;sil();birak();var i,x,y,q;
if(z.g){var k=no==1?1:0;q=b.y[b.g[k]][0];i=k;x=q[0];y=q[1]}else{if(b.g){var son=z.G[z.G.length-1],ky=b.y[son.k]||[],iy=ky.some(function(c){return c[0]==son.x&&c[1]==son.y});if(!iy){soyle(ky.length?['This gizmo works better in another spot. Undo to move it','Bu makine başka bir yerde daha iyi çalışır. Geri alıp taşıyın']:['Another gizmo does better here. Undo and pick again','Burada başka bir makine daha çok işe yarar. Geri alıp yeniden seçin'],'uy');$('[data-a=geri]').classList.add('isa');return}}
q=(yol(z,b)||[])[0];if(!q){soyle(['No way to the target from here. Try undo','Buradan hedefe yol kalmadı. Geri almayı deneyin'],'uy');$('[data-a=geri]').classList.add('isa');return}i=q[0];x=q[1];y=q[2]}
hucre(i).forEach(function(s){ek('nw-ip',x+s[0],y+s[1])});var t=tp.querySelector('[data-i="'+i+'"]');t.classList.add('isa');setTimeout(function(){t.classList.remove('isa')},2400);
soyle(z.g?[AD[b.g[i]][0]+' goes to the glowing cell',AD[b.g[i]][1]+' parlayan kareye']:['Put this piece on the glowing cells','Bu parçayı parlayan karelere koyun']);var u=document.createElement('span'),pa=z.g?['','']:PA[z.P[i]];u.className='nw-gz';u.textContent=T('. '+pa[0]+' row '+(y+1)+', column '+(x+1),'. '+pa[1]+' '+(y+1)+'. satır '+(x+1)+'. sütun');st.appendChild(u)};
function git(i){kur(i);odakT()}function odakT(){if(kb)odak()}
wn.querySelector('.nw-q').onclick=function(){git(no+1)};wn.querySelector('.nw-lr button').onclick=function(){git(no)};
A('.nw-b button').forEach(function(q,i){q.onclick=function(){kur(i)}});
var gd=new Image();gd.onerror=function(){R.classList.add('nw-gy')};gd.src=I+'cell.webp';
kur(0);
document.getElementById('lg').addEventListener('click',function(){setTimeout(function(){if(!mes){var s=sec!=null||sur;tepsi();sil();birak();if(s)notr();else soyle(msg);oku()}raf(rs)})});
// İlk bakışta ilk hamle: boşluk ve parçası birlikte parlar
var ii=new IntersectionObserver(function(E){if(!E[0].isIntersecting)return;ii.disconnect();if(no||gec.length||sec!=null||sur||mes)return;[3,4].forEach(function(x){ek('nw-il',x,2)});tp.firstChild.classList.add('isa')},{threshold:.7});ii.observe(h);
// Tahta ekrandayken alttaki mağaza çubuğu çekilir: Geri al, İpucu ve Yeniden düğmelerini örtmesin
new IntersectionObserver(function(E){R.classList.toggle('nw-kz',E[E.length-1].intersectionRatio>=.6)},{threshold:[0,.6]}).observe($('.nw-t'));
// Makine rafı: seçilen makinenin tahtadaki işi küçük bir şemada görünür
var ML=A('.nw-m'),dg=$('.nw-dg'),rs=0;
function raf(i){rs=i;ML.forEach(function(q,k){q.setAttribute('aria-pressed',k==i)});var m=ML[i],d=m.dataset.d;$('.nw-da').textContent=m.dataset[R.lang=='tr'?'atr':'aen'];$('.nw-dt').textContent=m.dataset[R.lang=='tr'?'ttr':'ten'];
dg.innerHTML=d.split('').map(function(c,k){var g={l:'b-o',x:'b-b',X:'b-b',k:'b-p',L:'b-o',K:'b-o'}[c],mk=c=='L'?'spark':c=='S'?'spark':c=='N'?'lens':k==12?m.dataset.g.slice(2):'';return '<i class="nw-c-'+c+'" style="--k:'+(k%5)+'">'+(g||k==12?gor(g||'b-o'):'')+(mk?'<img class="mk" src="'+I+'g-'+mk+'.webp" alt="">':'')+'</i>'}).join('')+(m.dataset.o?'<img class="nw-do" src="'+I+m.dataset.o+'.webp" alt="">':'')}
ML.forEach(function(q,i){q.onclick=function(){raf(i)}});if(ML.length)raf(0);
var gi=new IntersectionObserver(function(E){if(E[0].isIntersecting){raf(rs);gi.disconnect()}},{threshold:.5});if(dg)gi.observe(dg);
// Zor bölümler: görününce mengene gevşer, sarkaç sallanır
var zi=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('nw-can');zi.unobserve(e.target)}})},{threshold:.6});A('.nw-sh').forEach(function(q){zi.observe(q)});
})();
