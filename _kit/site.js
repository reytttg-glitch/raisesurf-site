/* shared: data, helpers, header, menu, modal, reveal */
const CUT=new Date();CUT.setFullYear(CUT.getFullYear()-1);
/* 投稿データ：assets/posts.js（window.RS_DATA）。読み込めなかった場合は RS_FAIL=true */
const RS_FAIL=!Array.isArray(window.RS_DATA);
const P=(window.RS_DATA||[]).filter(p=>new Date(p.d)>=CUT).sort((a,b)=>b.d.localeCompare(a.d)).map((p,i)=>({...p,i}));
const LOGO={"ROCKHOPPER": "img/brand/n/rockhopper.png", "OBEY": "img/brand/n/obey.png", "POLER": "img/brand/n/poler.png", "O'NEILL": "img/brand/n/oneill.png", "4DIMENSIONS": "img/brand/n/4dimensions.png", "SPE-X": "img/brand/n/spex.png", "CHANNEL ISLANDS": "img/brand/n/channelislands.png", "FCS": "img/brand/n/fcs.png", "Db": "img/brand/n/db.png", "POST GENERAL": "img/brand/n/postgeneral.png", "FREEWATERS": "img/brand/n/freewaters.png", "SEXWAX": "img/brand/n/sexwax.png", "AGILITY": "img/brand/n/agility.png", "DECANT": "img/brand/n/decant.png", "STANCE": "img/brand/n/stance.png", "OPTIMISTIC": "img/brand/n/optimistic.png", "RAINBOW SANDALS": "img/brand/n/rainbowsandals.png", "CREATURES": "img/brand/n/creatures.png", "MEVIUS": "img/brand/n/mevius.png", "VIRTURE": "img/brand/n/virture.png", "RAISE SURFBOARDS": "img/brand/n/raiseboard.png", "RAISE WETSUITS": "img/brand/n/raiseboard.png", "RAISE ORIGINAL": "img/brand/n/raise.png"};
/* ロゴの表示幅（%）：tools/logos.py が面積と濃さから自動計算。個別調整は tools/logos.py の SCALE で */
const LOGOW={"ROCKHOPPER": 39.6, "OBEY": 63.2, "POLER": 38.8, "O'NEILL": 70.8, "4DIMENSIONS": 36.8, "SPE-X": 86.0, "CHANNEL ISLANDS": 34.1, "FCS": 59.6, "Db": 80.8, "POST GENERAL": 47.2, "FREEWATERS": 34.8, "SEXWAX": 34.2, "AGILITY": 62.9, "DECANT": 91.2, "STANCE": 30.9, "OPTIMISTIC": 86.0, "RAINBOW SANDALS": 51.3, "CREATURES": 41.6, "MEVIUS": 86.0, "VIRTURE": 53.0, "RAISE SURFBOARDS": 31.0, "RAISE WETSUITS": 31.0, "RAISE ORIGINAL": 38.0};
/* ホバー時に本来の色で見せるロゴ（tools/logos.py が自動更新） */
const LOGOC={"FREEWATERS": "img/brand/c/freewaters.png", "RAINBOW SANDALS": "img/brand/c/rainbowsandals.png"};
const CATS=[['ウエットスーツ','WETSUITS'],['サーフボード','SURFBOARDS'],['アパレル','APPAREL'],['ギア・雑貨','GEAR & GOODS'],['イベント・大会','EVENTS'],['スクール・ライダー','SCHOOL & RIDERS'],['お知らせ','NEWS']];
const EN=Object.fromEntries(CATS);
/* ライダー：[名前, Instagram, メイン写真, 位置, 追加写真[[ファイル名, 位置], …]]（追加写真はチームページで切り替え表示） */
const RIDERS=[['MITSUYOSHI','mitsuyoshi.nakamura.5','r_mitsu','42% 45%',[['r_mitsu_2','45% 32%'],['r_mitsu_3','56% 45%']]],['AIRI','airi_surf_','r_airi','62% 40%',[['r_airi_2','42% 35%']]],['RAY','ray.surf','r_rei','55% 40%',[['r_rei_2','58% 45%'],['r_rei_3','50% 40%']]],['YUGO','yuugo2459','r_yugo_2','55% 55%',[['r_yugo_3','66% 45%'],['r_yugo_4','62% 45%'],['r_yugo','50% 25%']]]];
/* トップの写真スライド：先頭はお店の写真、そのあとライダー */
const HERO=[['RAISE SURF','raisesurf','SHOP'],...RIDERS.map(r=>[r[0],r[1],'RIDER'])];
const IG='https://www.instagram.com/raisesurf/',MAP='https://maps.app.goo.gl/u7Rg5p1ma2siDhhj6',SITE='https://reytttg-glitch.github.io/raisesurf-site/';
const esc=x=>String(x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 一度見たページ（ブラウザの戻る・再訪問）：<head> の判定で html.seen が付く。導入・スクロール表示のアニメーションを省略 */
const SEEN=document.documentElement.classList.contains('seen');
/* 今日（日本時間の日付）。キャンペーンの期間などは日本時間で判定 */
const today=(()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Tokyo'}));d.setHours(0,0,0,0);return d})();
const dl=s=>new Date(s+'T00:00:00');
const md=s=>{const[,m,d]=s.split('-');return `${m}.${d}`};
const dot=s=>s.replace(/-/g,'.');
const OFF=window.__IMG||null;
const src=p=>OFF?(OFF[p.k]||''):`img/${p.k}.jpg`;
const fimg=n=>OFF?(OFF['@'+n]||''):`img/${n}.jpg`;
const fsrc=n=>OFF?'':`<source type="image/webp" srcset="img/${n}.webp">`;
/* <picture> with WebP + JPEG fallback (the offline build swaps in embedded JPEGs) */
const SZ_CARD='(max-width:760px) 46vw, 320px',SZ_BIG='(max-width:760px) 100vw, 56vw';
const pic=(p,alt='',lazy=true,cls='ld',sz=SZ_CARD)=>{if(OFF)return `<img class="${cls}" src="${src(p)}" alt="${esc(alt)}"${lazy?' loading="lazy"':''} decoding="async">`;const w=p.iw||600;const ss=w>520?`img/${p.k}-480.webp 480w, img/${p.k}.webp ${w}w`:`img/${p.k}.webp ${w}w`;return `<picture><source type="image/webp" srcset="${ss}" sizes="${sz}"><img class="${cls}" src="img/${p.k}.jpg" alt="${esc(alt)}" width="600" height="600"${lazy?' loading="lazy"':''} decoding="async"></picture>`};
const cut=(s,n)=>{const a=Array.from(s);return a.length>n?a.slice(0,n).join('')+'…':s};
const ex=p=>{const L=p.x.split('\n').map(s=>s.trim()).filter(Boolean);const w=p.t.split(/[\s　（）()]+/).filter(s=>s.length>2);return((L.length>1&&w.some(x=>L[0].includes(x)))?L.slice(1):L).join(' ').replace(/\s+/g,' ')};
const live=p=>p.e&&dl(p.e)>=today;
const ended=p=>p.e&&dl(p.e)<today;
/* 1投稿に複数ブランドがある場合は bs（配列）に追加ブランドを入れる */
const hasB=(p,b)=>p.b===b||(p.bs||[]).includes(b);
const days=p=>Math.round((dl(p.e)-today)/864e5);
const meta=(p,n)=>`<span class="meta">${n?`<span>${n}</span>`:''}<span>${esc(md(p.d))}</span>${p.b?`<b>${esc(p.b)}</b>`:''}<span>${esc(EN[p.c]||p.c)}</span></span>`;
/* 動画の投稿：再生アイコン付きのラベル。サイト内で再生できるリール（pe）は PLAY */
const VFLAG=p=>`<span class="flag v"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4L19 12z"/></svg>${p.pe?'PLAY':'VIDEO'}</span>`;
const SZ_LEAD='(max-width:700px) 92vw, (max-width:1080px) 64vw, 640px';
const card=(p,ctx='grid',lead=false)=>`<button class="card hov${lead?' lead':''}" data-i="${p.i}" data-ctx="${ctx}"><span class="frame">${pic(p,'',true,'ld',lead?SZ_LEAD:SZ_CARD)}${live(p)?'<span class="flag">NOW ON</span>':ended(p)?'<span class="flag end">終了</span>':p.v?VFLAG(p):''}</span>${meta(p)}<h3>${esc(p.t)}</h3>${lead?`<p class="ex">${esc(cut(ex(p),120))}</p>`:''}</button>`;
const bc={};P.forEach(p=>{[p.b,...(p.bs||[])].filter(Boolean).forEach(b=>bc[b]=(bc[b]||0)+1)});
const BRANDS=Object.keys(bc).sort((a,b)=>bc[b]-bc[a]||a.localeCompare(b));
const searchURL=o=>{const u=new URLSearchParams();Object.entries(o).forEach(([k,v])=>v&&u.set(k,v));const q=u.toString();return 'search.html'+(q?'?'+q:'')};

/* open status — 月〜土 12:00–21:00 / 日・祝 15:00–20:00（臨時休業・連休は営業スケジュール投稿で案内） */
/* 日本の祝日（振替休日・国民の休日を含む） */
const jpHol=(()=>{const b=(y,m,d)=>{const w=new Date(y,m-1,d).getDay(),n=Math.floor((d-1)/7)+1,k=y-1980,v=Math.floor(20.8431+.242194*k-Math.floor(k/4)),a=Math.floor(23.2488+.242194*k-Math.floor(k/4));
 const f={'1-1':1,'2-11':1,'2-23':1,'4-29':1,'5-3':1,'5-4':1,'5-5':1,'8-11':1,'11-3':1,'11-23':1};if(f[m+'-'+d])return true;if(m===3&&d===v||m===9&&d===a)return true;
 if(w===1&&((m===1&&n===2)||(m===7&&n===3)||(m===9&&n===3)||(m===10&&n===2)))return true;return false};
 const ymd=t=>[t.getFullYear(),t.getMonth()+1,t.getDate()];const sh=(t,i)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);
 return t=>{if(b(...ymd(t)))return true;let p=sh(t,-1);while(b(...ymd(p))){if(p.getDay()===0)return true;p=sh(p,-1)}
  return t.getDay()!==0&&b(...ymd(sh(t,-1)))&&b(...ymd(sh(t,1)))}})();
const HOURS={0:[15,20],1:[12,21],2:[12,21],3:[12,21],4:[12,21],5:[12,21],6:[12,21]};
/* 毎月の営業スケジュール（_kit/schedule.json）：休業日と特別な営業時間。その月の分がなければ通常の営業時間 */
const SD=(()=>{const c=new Set(),h={},m=(window.RS_SCHED||{}).months||{};Object.values(m).forEach(x=>{(x.closed||[]).forEach(d=>c.add(d));Object.assign(h,x.hours||{})});return{c,h,m}})();
const ymdS=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
const WD='日月火水木金土';
function dayInfo(t){const k=ymdS(t);if(SD.c.has(k))return{closed:true,dow:-1};const hol=jpHol(t);const dow=hol?0:t.getDay();const[o,c]=SD.h[k]||HOURS[dow];return{closed:false,o,c,dow,hol}}
function nextOpen(d){for(let i=1;i<60;i++){const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);const x=dayInfo(t);if(!x.closed)return{t,o:x.o,i,txt:i===1?`明日は ${x.o}:00`:`次の営業は ${t.getMonth()+1}/${t.getDate()}(${WD[t.getDay()]}) ${x.o}:00`}}return{txt:''}}
function shopNow(){const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Tokyo'}));const di=dayInfo(d);const h=d.getHours()+d.getMinutes()/60;
 if(di.closed)return{open:false,off:true,d,o:0,c:0,hol:false,dow:-1,label:'本日は休業日',short:'CLOSED'};
 const{o,c,hol,dow}=di;const open=h>=o&&h<c;return{open,off:false,d,o,c,hol,dow,label:open?`OPEN NOW · ${c}:00まで`:(h<o?`本日 ${o}:00 OPEN`:'本日の営業は終了'),short:open?'営業中':(h<o?`${o}:00 OPEN`:'CLOSED')}}
const SCHED=P.find(p=>/営業スケジュール/.test(p.t));

/* header */
{const hd=$('hd'),solidAfter=hd.dataset.solid?0:1;if(!solidAfter)hd.classList.add('solid');if(hd.dataset.light)hd.classList.add('onlight');let ly=scrollY,tk=0;const hero=document.querySelector('[data-hero]');const abar=$('abar');
 const v=$('visitBtn');if(v){const s=shopNow();v.classList.toggle('closed',!s.open);v.querySelector('span').textContent=s.open?'営業中・来店':'来店・アクセス'}
 const upd=()=>{tk=0;const y=scrollY,H=hd.offsetHeight;const past=hero?hero.getBoundingClientRect().bottom<H:y>8;
  if(solidAfter)hd.classList.toggle('solid',past);hd.classList.toggle('compact',y>40);
  const menuOpen=$('menu').classList.contains('open');
  if(y>ly+4&&y>innerHeight*.9&&!menuOpen)hd.classList.add('hide');else if(y<ly-4||y<innerHeight*.5)hd.classList.remove('hide');
  document.documentElement.style.setProperty('--hdv',hd.classList.contains('hide')?'0px':H+'px');ly=y;
  const sm=document.documentElement.scrollHeight-innerHeight;hd.style.setProperty('--sp',sm>0?Math.min(1,y/sm).toFixed(4):0);
  if(abar)abar.classList.toggle('show',y>innerHeight*.6);
  document.querySelectorAll('.nav [data-s]').forEach(l=>{const s=$(l.dataset.s);if(!s)return;const r=s.getBoundingClientRect();l.classList.toggle('on',r.top<innerHeight*.4&&r.bottom>innerHeight*.4)})};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd();}

/* menu */
{const m=$('menu'),b=$('burger');const set=o=>{m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('menuX').focus({preventScroll:true}),60);else b.focus({preventScroll:true})};
 b.addEventListener('click',()=>set(true));$('menuX').addEventListener('click',()=>set(false));
 m.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;/* 同じページ内のリンクは閉じるだけ */const u=new URL(a.href,location.href);if(u.pathname===location.pathname&&!u.hash){e.preventDefault()}set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open'))set(false)});
 /* PC：ホバー中のページの写真を右に表示。最初は現在のページ */
 const pics=[...m.querySelectorAll('.mp-i')];const show=n=>pics.forEach(p=>{const on=p.dataset.n===String(n);p.classList.toggle('on',on);if(on){const i=p.querySelector('img');i.loading='eager'}});
 const cur=m.querySelector('.mnav a[aria-current=page]');const home=cur?cur.dataset.n:0;show(home);
 m.querySelector('.mnav').addEventListener('mouseover',e=>{const a=e.target.closest('[data-n]');if(a)show(a.dataset.n)});
 m.querySelector('.mnav').addEventListener('focusin',e=>{const a=e.target.closest('[data-n]');if(a)show(a.dataset.n)});
 m.querySelector('.mnav').addEventListener('mouseleave',()=>show(home));
 const ms=$('mStat');if(ms){const s=shopNow();ms.classList.toggle('closed',!s.open);ms.querySelector('span').textContent=s.open?`Open now — ${s.c}:00まで`:s.label}}

/* modal */
let CTX=[],CUR=-1;
const CTXS={latest:()=>P.slice(0,12),now:()=>P.filter(live),ev:()=>P.filter(p=>p.c==='イベント・大会'),all:()=>P};
function openPost(i,c){const f=(window.CTXS_EXTRA&&window.CTXS_EXTRA[c])||CTXS[c]||CTXS.all;CTX=f();if(!CTX.some(p=>p.i===i))CTX=P;CUR=CTX.findIndex(p=>p.i===i);showPost();const d=$('dlg');if(!d.open){d.showModal?d.showModal():d.setAttribute('open','')}document.body.style.overflow='hidden'}
function showPost(){const p=CTX[CUR];if(!p)return;const im=$('dImg');im.src=src(p);im.alt=p.t;vid(p);$('dT').textContent=p.t;$('dX').textContent=p.x;$('dLink').href=p.u;
 $('dMeta').innerHTML=`<span>${esc(dot(p.d))}</span>${p.b?`<b>${esc(p.b)}</b>`:''}<span>${esc(EN[p.c]||p.c)}</span>${p.by?`<span>@${esc(p.by)}</span>`:''}${p.e?`<span class="per${live(p)?' on':''}">${live(p)?'期間':'終了'}：〜${esc(dot(p.e))}</span>`:''}${p.v?(p.pe?'<span>VIDEO</span>':'<span>VIDEO · Instagramで再生</span>'):''}`;
 $('dB').innerHTML=p.b?`<a class="chip" href="${searchURL({b:p.b})}">${esc(p.b)} の投稿をすべて見る →</a>`:'';
 $('dCount').textContent=`${String(CUR+1).padStart(2,'0')} / ${String(CTX.length).padStart(2,'0')}`;
 $('dPrev').hidden=CUR<=0;$('dNext').hidden=CUR>=CTX.length-1;document.querySelector('.mt').scrollTop=0}
/* reels playable outside Instagram (pe: true): Instagram embed in the detail view; other reels keep the photo + link */
function vid(p){const box=document.querySelector('.mimg');let f=$('dVid');if(f)f.remove();box.classList.toggle('vid',!!p.pe);if(!p.pe)return;
 f=document.createElement('iframe');f.id='dVid';f.title=p.t+'（Instagramのリール）';f.loading='lazy';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';
 f.src='https://www.instagram.com/reel/'+encodeURIComponent(p.k)+'/embed/';box.appendChild(f)}
function closePost(){if($('dlg').open)$('dlg').close();document.body.style.overflow=''}
$('dPrev').addEventListener('click',()=>{if(CUR>0){CUR--;showPost()}});
$('dNext').addEventListener('click',()=>{if(CUR<CTX.length-1){CUR++;showPost()}});
$('dClose').addEventListener('click',closePost);
$('mw').addEventListener('click',e=>{if(e.target===$('mw'))closePost()});
$('dlg').addEventListener('close',()=>{document.body.style.overflow='';const f=$('dVid');if(f)f.remove()});
document.addEventListener('keydown',e=>{if(!$('dlg').open)return;if(e.key==='ArrowLeft')$('dPrev').click();if(e.key==='ArrowRight')$('dNext').click()});
{let sx=0,sy=0;const m=document.querySelector('.mimg');m.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});m.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))(dx<0?$('dNext'):$('dPrev')).click()},{passive:true})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;e.preventDefault();openPost(+t.dataset.i,t.dataset.ctx)});

/* 写真の拡大（ギャラリー）：data-zoom の写真をクリックで全画面表示。
   同じ [data-gal] の中の写真は ← → ・スワイプ・矢印ボタンで切り替え。data-zoom="a.jpg|b.jpg" で1点に複数枚 */
{const z=$('zm'),zi=$('zImg');let back=null,L=[],n=0;
 const capOf=f=>f.dataset.cap||(f.querySelector('figcaption')?f.querySelector('figcaption').textContent.trim():'')||(f.querySelector('img')?f.querySelector('img').alt:'');
 const entries=f=>{const im=f.querySelector('img');const ss=OFF&&im?[im.src]:f.dataset.zoom.split('|');const c=capOf(f);return ss.map((s,i)=>({s,c,alt:im?im.alt:'',k:ss.length>1?`${i+1}/${ss.length}`:''}))};
 const draw=d=>{const e=L[n];if(!e)return;zi.classList.remove('sw');void zi.offsetWidth;zi.style.setProperty('--dx',(d||0)*24+'px');zi.src=e.s;zi.alt=e.alt||e.c;zi.classList.add('sw');
  $('zCap').textContent=e.c+(e.k?`（${e.k}）`:'');$('zCap').hidden=!e.c;$('zNo').textContent=L.length>1?`${String(n+1).padStart(2,'0')} / ${String(L.length).padStart(2,'0')}`:'';
  $('zPrev').hidden=$('zNext').hidden=L.length<2;
  [L[n+1],L[n-1]].forEach(x=>{if(x){const p=new Image();p.src=x.s}})};
 const open=(list,i)=>{if(!z||!list.length)return;back=document.activeElement;L=list;n=i;draw(0);z.showModal?z.showModal():z.setAttribute('open','');document.body.style.overflow='hidden'};
 const go=d=>{if(L.length<2)return;n=(n+d+L.length)%L.length;draw(d)};
 const close=()=>{if(z.open)z.close()};
 window.RS_ZOOM=open;
 if(z){z.addEventListener('click',e=>{if(e.target===z||e.target.id==='zSt')close()});$('zClose').addEventListener('click',close);$('zPrev').addEventListener('click',()=>go(-1));$('zNext').addEventListener('click',()=>go(1));
  z.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  let sx=0,sy=0;$('zSt').addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});$('zSt').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)close()},{passive:true});
  z.addEventListener('close',()=>{if(!$('dlg').open)document.body.style.overflow='';zi.removeAttribute('src');if(back)back.focus({preventScroll:true})});}
 document.addEventListener('click',e=>{const f=e.target.closest('[data-zoom]');if(!f||e.target.closest('a'))return;e.preventDefault();
  const g=f.closest('[data-gal]');const fs=g?[...g.querySelectorAll('[data-zoom]')]:[f];let list=[],at=0;fs.forEach(x=>{if(x===f)at=list.length;list=list.concat(entries(x))});open(list,at)});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-zoom]')){e.preventDefault();e.target.click()}});
 document.querySelectorAll('[data-zoom]').forEach(f=>{if(f.tagName!=='BUTTON'){f.tabIndex=0;f.setAttribute('role','button')}if(!f.getAttribute('aria-label'))f.setAttribute('aria-label','写真を拡大する')});
 const dz=()=>{const p=CTX[CUR];if(p)open([{s:src(p),c:p.t,alt:p.t,k:''}],0)};$('dImg').addEventListener('click',dz);if($('dZoom'))$('dZoom').addEventListener('click',dz);}

/* image fit (flyers / tall images are shown whole) + fade-in */
{const fit=i=>{if(!i.naturalWidth)return;i.classList.remove('ld');const r=i.naturalWidth/i.naturalHeight;if(i.closest('.card,.fitme'))i.classList.toggle('fit',r<.7||r>1.05)};
 document.addEventListener('load',e=>{const t=e.target;if(t.tagName==='IMG'&&t.classList.contains('ld'))fit(t)},true);
 document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG')t.classList.remove('ld')},true);
 const sweep=()=>document.querySelectorAll('img.ld').forEach(i=>{if(i.complete)fit(i)});
 new MutationObserver(sweep).observe(document.body,{childList:true,subtree:true});sweep();}

/* reveal */
function reveal(sel){if(!('IntersectionObserver' in window)||RM||SEEN)return;const io=window.__io||(window.__io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'}));
 document.querySelectorAll(sel).forEach((el,i)=>{if(el.classList.contains('rv')||el.dataset.rv)return;if(!el.classList.contains('wipe')&&!el.classList.contains('lines')&&!el.classList.contains('mask'))el.classList.add('rv');el.dataset.rv=1;if(!el.style.transitionDelay)el.style.transitionDelay=(i%4)*50+'ms';io.observe(el)})}
document.querySelectorAll('.y').forEach(e=>e.textContent=new Date().getFullYear());
/* トップへ戻る */
{const t=document.createElement('a');t.href='#top';t.className='totop';t.setAttribute('aria-label','ページの先頭へ戻る');t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';document.body.appendChild(t);
 t.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:RM?'auto':'smooth'});(document.querySelector('.logo')||document.body).focus({preventScroll:true})});
 const up=()=>t.classList.toggle('show',scrollY>innerHeight*1.6);addEventListener('scroll',up,{passive:true});up();}
/* メニュー：Tabキーのフォーカスをメニュー内に閉じ込める */
{const m=$('menu');m.addEventListener('keydown',e=>{if(e.key!=='Tab'||!m.classList.contains('open'))return;const f=[...m.querySelectorAll('a,button')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});}

/* パララックス（控えめ）：data-par を付けた画像を、スクロールに合わせて少しだけ動かす */
if(!RM&&matchMedia('(min-width:761px)').matches){const els=[...document.querySelectorAll('[data-par]')];if(els.length){let tk=0;const run=()=>{tk=0;const h=innerHeight;els.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const k=((r.top+r.height/2)-h/2)/h;el.style.transform=`translate3d(0,${(k*-(+el.dataset.par||40)).toFixed(1)}px,0) scale(1.08)`})};addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(run)},{passive:true});run()}}

/* 写真のスクロール連動：data-sc の写真は、画面に入るにつれて少し寄り（1.1→1.02）、ゆっくり上下に動く */
if(!RM){const els=[...document.querySelectorAll('[data-sc]')];if(els.length){let tk=0;const run=()=>{tk=0;const h=innerHeight;els.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;const p=Math.min(1,Math.max(0,(h-r.top)/(h+r.height)));el.style.transform=`translate3d(0,${((p-.5)*-5).toFixed(2)}%,0) scale(${(1.1-.08*Math.min(1,p*1.7)).toFixed(3)})`})};addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(run)},{passive:true});addEventListener('resize',run);run()}}
/* 見出しのマスク・リビール（初回の表示のみ） */
if(!RM&&!SEEN&&'IntersectionObserver' in window){document.querySelectorAll('.sh h2,.bh h2,.du-h,.vt h2,.shp2 h3,.cus h3,.cu-head h2,.sc h2,.vg h2,.st-head h2,.igh h2,.goods b,.ah h1').forEach(h=>h.classList.add('mask'));reveal('.mask')}

/* ---------- 映像（data-vc）：写真が動いているように見せる補助的な映像 ----------
   画面に入ったら音なしで自動再生・外れたら一時停止・ループ。読み込みは画面に近づいてから（preload="none"）。
   同時に再生・読み込みする映像は1本だけ。最初のフレームが出てからフェードイン。
   動きを減らす設定・データセーバーでは自動再生せず、小さな再生ボタンで再生できる。読み込みに失敗したらポスター画像のまま */
{const V=[...document.querySelectorAll('[data-vc]')];
 if(V.length){const sd=!!(navigator.connection&&navigator.connection.saveData);const AUTO=!RM&&!sd&&'IntersectionObserver' in window;
  const ICON='<svg class="pa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14"/><rect x="13.9" y="5" width="3.6" height="14"/></svg><svg class="pl" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4L19 12z"/></svg>';
  const vis=w=>{const r=w.getBoundingClientRect();return r.bottom>innerHeight*.2&&r.top<innerHeight*.8};
  V.forEach(w=>{const v=w.querySelector('video');let b=w.querySelector('.vc-t');
   if(!b){b=document.createElement('button');b.type='button';b.className='vc-t';w.appendChild(b)}b.innerHTML=ICON;
   v.muted=true;v.playsInline=true;v.loop=true;v.removeAttribute('controls');
   const load=()=>{if(v.dataset.on)return;v.dataset.on='1';const sm=v.dataset.srcSm&&matchMedia('(max-width:760px)').matches;v.src=sm?v.dataset.srcSm:v.dataset.src};
   const ui=()=>{const p=!v.paused;w.classList.toggle('playing',p);b.setAttribute('aria-label',p?'映像を一時停止':'映像を再生');b.setAttribute('aria-pressed',String(p))};
   w._play=()=>{if(w.classList.contains('err'))return;load();V.forEach(x=>{if(x!==w){const o=x.querySelector('video');if(!o.paused)o.pause()}});const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{w.classList.add('blocked');ui()})};
   w._pause=()=>{if(!v.paused)v.pause()};
   v.addEventListener('playing',()=>{w.classList.add('ready');w.classList.remove('blocked');ui()});
   v.addEventListener('pause',ui);
   v.addEventListener('error',()=>{w.classList.add('err');w.classList.remove('playing')});
   b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(v.paused){w.dataset.user='';w._play()}else{w.dataset.user='paused';v.pause()}});
   ui()});
  if(AUTO){const io=new IntersectionObserver(es=>es.forEach(e=>{const w=e.target;if(e.isIntersecting&&e.intersectionRatio>=.35){if(w.dataset.user!=='paused')w._play()}else w._pause()}),{threshold:[0,.35]});V.forEach(w=>io.observe(w))}
  else V.forEach(w=>w.classList.add('manual'));
  document.addEventListener('visibilitychange',()=>V.forEach(w=>{if(document.hidden)w._pause();else if(AUTO&&w.dataset.user!=='paused'&&vis(w))w._play()}));
  window.RS_VC=V}}
/* フッターの営業状況 */
{const f=$('fSt');if(f){const s=shopNow();f.classList.toggle('closed',!s.open);f.querySelector('span').textContent=s.open?`Open now — ${s.c}:00まで`:s.label}}
