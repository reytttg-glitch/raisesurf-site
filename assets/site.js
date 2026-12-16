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

/* 旧URL（トップのページ内リンク）を新しいページへ転送：共有済みリンク対策 */
if(document.body.classList.contains('home')&&location.hash){const M={'#story':'about.html','#school':'school.html','#custom':'custom.html','#team':'team.html','#brands':'brands.html','#events':'events.html','#visit':'access.html','#follow':'about.html#follow'};const to=M[location.hash];if(to)location.replace(to)}
/* ---------- hero film（トップ） ---------- */
if($('film')){const S=[...document.querySelectorAll('.shot')],hero=document.querySelector('.hero'),reel=$('reel');let k=0,tm=0,play=!RM;const DUR=7000;
 reel.innerHTML=HERO.map((r,j)=>`<button data-k="${j}" aria-label="${r[0]}の写真を表示"><i></i><small>${String(j+1).padStart(2,'0')}</small></button>`).join('')+`<button class="pp" id="pp" aria-label="スライドの自動再生を一時停止" aria-pressed="false"><svg class="pa" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg><svg class="pl" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></button>`;
 const B=[...reel.querySelectorAll('[data-k]')];reel.style.setProperty('--dur',DUR+'ms');
 const go=n=>{k=(n+S.length)%S.length;S.forEach((s,j)=>{s.classList.toggle('on',j===k);if(j===k){const im=s.querySelector('img');im.loading='eager';im.style.animation='none';im.offsetWidth;im.style.animation=''}});
  B.forEach((b,j)=>{b.classList.remove('on');b.classList.toggle('done',j<k);b.querySelector('i').offsetWidth;if(j===k)b.classList.add('on');b.setAttribute('aria-current',j===k)});
  const r=HERO[k];{const c=$('cred');if(c.dataset.k!==undefined&&c.dataset.k!=String(k)){c.classList.remove('sw');void c.offsetWidth;c.classList.add('sw')}c.dataset.k=k}$('cLab').textContent=r[2];$('cName').textContent=r[0];$('cIg').textContent='@'+r[1];$('cred').href='https://www.instagram.com/'+r[1]+'/';$('fNo').textContent=String(k+1).padStart(2,'0');
  clearTimeout(tm);if(play)tm=setTimeout(()=>go(k+1),DUR)};
 B.forEach(b=>b.addEventListener('click',()=>go(+b.dataset.k)));
 $('pp').addEventListener('click',()=>{play=!play;hero.classList.toggle('paused',!play);$('pp').setAttribute('aria-pressed',!play);$('pp').setAttribute('aria-label',play?'スライドの自動再生を一時停止':'スライドの自動再生を再開');clearTimeout(tm);if(play)tm=setTimeout(()=>go(k+1),DUR/2)});
 if(!play)hero.classList.add('paused');
 {let sx=0;const f=$('film');f.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});f.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(k+(dx<0?1:-1))},{passive:true})}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(tm);else if(play){clearTimeout(tm);tm=setTimeout(()=>go(k+1),DUR)}});
 go(0);
 const ck=()=>{const s=shopNow();$('clock').textContent=String(s.d.getHours()).padStart(2,'0')+':'+String(s.d.getMinutes()).padStart(2,'0');const hs=$('hState');hs.textContent=s.open?`営業中 · ${s.c}:00まで`:(s.label.replace('本日の営業は終了','本日の営業は終了'));hs.closest('a').classList.toggle('open',s.open)};ck();setInterval(ck,30000);}

/* ---------- campaign ---------- */
if($('now')){const L=P.filter(live).sort((a,b)=>a.e.localeCompare(b.e));if(L.length){$('now').hidden=false;$('nowRow').innerHTML=L.map(p=>{const n=days(p);const[,m,d]=p.e.split('-');return `<button class="cp hov" data-i="${p.i}" data-ctx="now"><span class="frame">${pic(p,p.t)}</span><span class="tx"><span class="br">${esc(p.b||'RAISE SURF')}</span><h3>${esc(p.t)}</h3><span class="until"><span><small>UNTIL</small><b>${m}.${d}</b></span><span class="left"><small>${n===0?'LAST DAY':'DAYS LEFT'}</small><b>${n===0?'TODAY':n}</b></span></span></span></button>`}).join('')}}

/* ---------- latest（トップ：最新4件） ---------- */
if(RS_FAIL)document.querySelectorAll('#latest4,#schoolGrid,#igg').forEach(e=>e.innerHTML='<p class="loaderr">投稿を読み込めませんでした。<a href="https://www.instagram.com/raisesurf/">Instagram</a>でご覧ください。</p>');
if($('latest4')&&!RS_FAIL){const d=new Date();const is=$('issue');if(is)is.textContent=`Issue ${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}`;
 $('latest4').innerHTML=P.slice(0,4).map((p,j)=>`<button class="lc hov" data-i="${p.i}" data-ctx="latest"><span class="frame">${pic(p,p.t,j>1,'ld',j===0?SZ_BIG:SZ_CARD)}${live(p)?'<span class="flag">NOW ON</span>':p.v?VFLAG(p):''}</span><span class="no">${String(j+1).padStart(2,'0')}</span>${meta(p)}<h3>${esc(p.t)}</h3>${j===0?`<p>${esc(cut(ex(p),90))}</p>`:''}</button>`).join('');}

/* ---------- school / custom ---------- */
{const sp=P.find(p=>/スクール/.test(p.t));if(sp&&$('schoolPost')){const b=$('schoolPost');b.hidden=false;b.dataset.i=sp.i;b.dataset.ctx='all'}
 const O=P.filter(p=>/オーダー|カスタム/.test(p.t+p.x.slice(0,80))&&['サーフボード','ウエットスーツ','アパレル'].includes(p.c)).slice(0,10);window.CTXS_EXTRA={orders:()=>O,rider:()=>window.__RP||P};
 if($('orderRail'))$('orderRail').innerHTML=O.map(p=>card(p,'orders')).join('');
 if($('schoolGrid')){const L=P.filter(p=>/スクール/.test(p.t+p.x.slice(0,120))).slice(0,8);window.CTXS_EXTRA.school=()=>L;$('schoolGrid').innerHTML=L.map(p=>card(p,'school')).join('');if(!L.length)$('schoolGrid').closest('section').hidden=true}}

/* ---------- team ---------- */
if($('stage')){const st=$('stage'),ro=$('roster');let k=0;
 const PH=r=>[[r[2],r[3]],...(r[4]||[])];
 st.innerHTML=RIDERS.map((r,j)=>PH(r).map((f,n)=>`<div class="pic${j||n?'':' on'}" data-r="${j}" data-p="${n}"><picture>${fsrc(f[0])}<img src="${fimg(f[0])}" alt="${r[0]}${n?` の写真 ${n+1}`:''}" loading="lazy" style="object-position:${f[1]}"></picture></div>`).join('')).join('')+`<p class="big" id="sBig">${RIDERS[0][0]}</p><span class="no" id="sNo">01 / 04</span>`;
 ro.innerHTML=RIDERS.map((r,j)=>`<button class="rr" role="tab" id="rt${j}" aria-selected="${j===0}" data-r="${j}"><small>${String(j+1).padStart(2,'0')}</small><b>${r[0]}</b><span>@${r[1]}</span></button>`).join('');
 const set=j=>{k=j;const r=RIDERS[j];$('sBig').textContent=r[0];$('sNo').textContent=`${String(j+1).padStart(2,'0')} / 04`;
  ro.querySelectorAll('.rr').forEach((b,i)=>b.setAttribute('aria-selected',i===j));
  const rp=P.filter(p=>p.x.includes('@'+r[1])||p.by===r[1]);window.__RP=rp;
  const ph=PH(r);$('rinfo')&&($('rinfo').innerHTML=`<div class="rlinks"><a class="ig" href="https://www.instagram.com/${r[1]}/">@${esc(r[1])} ↗</a>${$('tmvid')?`<button type="button" class="ig rmv" data-mv="${r[0]}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4L19 12z"/></svg>映像で見る</button>`:''}</div>${ph.length>1?`<h4>Photos — ${ph.length}</h4><div class="rphotos">${ph.map((f,n)=>`<button data-p="${n}" aria-label="${r[0]} の写真 ${n+1} を表示" aria-pressed="${!n}"><span class="frame"><picture>${fsrc(f[0])}<img src="${fimg(f[0])}" alt="" loading="lazy" style="object-position:${f[1]}"></picture></span></button>`).join('')}</div>`:''}<h4>Latest appearances — ${rp.length} posts</h4>${rp.length?`<div class="rposts">${rp.slice(0,3).map(p=>`<button data-i="${p.i}" data-ctx="rider" aria-label="${esc(p.t)}"><span class="frame">${pic(p)}</span></button>`).join('')}</div><a class="arw" href="${searchURL({q:'@'+r[1]})}">${r[0]} の投稿をすべて見る<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>`:'<p class="none">直近1年の投稿には登場していません。</p>'}`);show(0)};
 /* 追加写真の切り替え */
 const show=n=>{st.querySelectorAll('.pic').forEach(p=>p.classList.toggle('on',+p.dataset.r===k&&+p.dataset.p===n));$('rinfo')&&$('rinfo').querySelectorAll('.rphotos button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
 $('rinfo')&&$('rinfo').addEventListener('click',e=>{const b=e.target.closest('.rphotos [data-p]');if(b)show(+b.dataset.p);const m=e.target.closest('[data-mv]');if(m&&window.RS_SEEK)RS_SEEK(m.dataset.mv)});
 ro.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)set(+b.dataset.r)});
 ro.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'&&e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const n=(k+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+4)%4;set(n);$('rt'+n).focus()});
 ro.addEventListener('mouseover',e=>{const b=e.target.closest('[data-r]');if(b&&matchMedia('(hover:hover)').matches&&+b.dataset.r!==k)set(+b.dataset.r)});
 set(0);
 /* ファーストビューの番号から選ぶ */
 document.querySelectorAll('[data-rider]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();set(+a.dataset.rider);$('team').scrollIntoView({behavior:RM?'auto':'smooth'})}));}

/* ---------- index + brands ---------- */
{const PICK={'ウエットスーツ':'DYjSGockfDX','サーフボード':'DWDgE78AALM','アパレル':'DZJ6XcgkTz7','ギア・雑貨':'DdBNsQhH_ZQ','イベント・大会':'Dd2lYdPH-3n','スクール・ライダー':'DYZj9m6RezT','お知らせ':''};
 if($('idx')){$('idx').innerHTML=CATS.map(([c,en],j)=>{const ps=P.filter(p=>p.c===c);if(!ps.length)return'';const im=ps.find(p=>p.k===PICK[c])||ps.find(p=>!p.v)||ps[0];return `<li><a href="${searchURL({c})}" data-peek="${esc(src(im))}"><small>${String(j+1).padStart(2,'0')}</small><b>${esc(en)}</b><span><em>${ps.length}</em>${esc(c)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a></li>`}).join('');
 const pk=$('peek'),pi=pk.querySelector('img');let tx=0,ty=0,cx=0,cy=0,raf=0;
 const loop=()=>{cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;pk.style.left=cx+'px';pk.style.top=cy+'px';raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.5?requestAnimationFrame(loop):0};
 $('idx').addEventListener('mousemove',e=>{tx=e.clientX+150;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)});
 $('idx').addEventListener('mouseover',e=>{const a=e.target.closest('[data-peek]');if(!a)return;if(pi.getAttribute('src')!==a.dataset.peek)pi.src=a.dataset.peek;pk.classList.add('on')});
 $('idx').addEventListener('mouseleave',()=>pk.classList.remove('on'));}
 const G={'ウエットスーツ':[],'サーフボード':[],'アパレル':[],'ギア・雑貨':[]};const GE={'ウエットスーツ':'WETSUITS','サーフボード':'SURFBOARDS','アパレル':'APPAREL','ギア・雑貨':'GEAR'};
 const BTOP={};BRANDS.forEach(b=>{if(b==='RAISE SURF')return;const cnt={};P.filter(p=>hasB(p,b)).forEach(p=>cnt[p.c]=(cnt[p.c]||0)+1);const top=Object.keys(cnt).sort((a,c)=>cnt[c]-cnt[a]).find(c=>G[c])||'ギア・雑貨';G[top].push(b);BTOP[b]=GE[top]});
 const groups=Object.entries(G).filter(([,v])=>v.length);let cur='';
 const item=b=>{const lg=LOGO[b],c=LOGOC[b],w=`--w:${LOGOW[b]||60}%`;return `<a class="bt${c?' hc':''}" href="${searchURL({b})}" aria-label="${esc(b)}（${bc[b]}件の投稿）"><span class="lg">${lg?`<img loading="lazy" src="${lg}" alt="" style="${w}">${c?`<img class="c" loading="lazy" src="${c}" alt="" style="${w}">`:''}`:`<span class="tx">${esc(b)}</span>`}</span><span class="nm"><b>${esc(b)}</b><span class="ct">${esc(BTOP[b]||'')}</span><span class="n">${bc[b]}<small> post${bc[b]>1?'s':''}</small></span></span></a>`};
 const draw=()=>{$('btabs').innerHTML=[['','ALL'],...groups.map(([g])=>[g,GE[g]])].map(([g,l])=>`<button data-bg="${esc(g)}" aria-pressed="${cur===g}">${l}</button>`).join('');const L=cur?G[cur]:groups.flatMap(([,v])=>v);$('wall').innerHTML=L.map(item).join('');};
 if($('nB')){$('nB').textContent=BRANDS.filter(b=>b!=='RAISE SURF').length;$('nC').textContent=CATS.filter(([c])=>P.some(p=>p.c===c)).length;$('nP').textContent=P.length}
 if($('bhome')){const L=groups.flatMap(([,v])=>v).sort((a,c)=>bc[c]-bc[a]).slice(0,12);if(L.length)$('bhome').innerHTML=L.map(item).join('');else $('bhome').closest('section').querySelector('.wall').hidden=true}
 if($('wall')){draw();$('btabs').addEventListener('click',e=>{const t=e.target.closest('[data-bg]');if(!t)return;cur=t.dataset.bg;draw()});
 }}

/* ---------- events ---------- */
/* イベントの開催日：タイトルの（12/13）のような表記から読む（投稿日より前の月なら翌年）。表記がなければ不明として扱う */
const evDate=p=>{const m=(p.t||'').match(/[（(](\d{1,2})\/(\d{1,2})[）)]/);if(!m)return null;const[y,pm]=p.d.split('-').map(Number);const mo=+m[1],da=+m[2];const yy=mo<pm-6?y+1:y;const d=new Date(yy,mo-1,da);return isNaN(d)?null:d};
if($('evu')){const U=P.filter(p=>p.c==='イベント・大会').map(p=>({p,d:evDate(p)})).filter(x=>x.d&&x.d>=today).sort((a,b)=>a.d-b.d);
 $('evu').innerHTML=U.length?`<div class="evu-h"><span class="k">Upcoming</span><b>開催予定</b></div><div class="evu-g">${U.map(({p,d})=>{const n=Math.round((d-today)/864e5);return `<button class="evu-c hov" data-i="${p.i}" data-ctx="ev"><span class="frame">${pic(p,p.t)}</span><span class="evu-t"><span class="dd">${d.getMonth()+1}.${String(d.getDate()).padStart(2,'0')}<small>${'SUN MON TUE WED THU FRI SAT'.split(' ')[d.getDay()]}</small></span><span class="cd">${n===0?'本日開催':`あと${n}日`}</span><strong>${esc(p.t)}</strong></span></button>`}).join('')}</div>`
 :`<p class="evu-none"><span class="k">Upcoming</span><span>開催予定のイベントは、決まりしだいInstagramでお知らせします。</span><a class="ul" href="${IG}">@raisesurf ↗</a></p>`}
if($('evl')){const ev=P.filter(p=>p.c==='イベント・大会');const f=ev.find(p=>p.k==='Dd38wG4H5mP')||ev[0];const rest=ev.filter(p=>p!==f).slice(0,+($('evl').dataset.max||6));
 if(f){const[y,m,d]=f.d.split('-');$('evf').innerHTML=`<button class="evf hov" data-i="${f.i}" data-ctx="ev"><span class="frame">${pic(f,f.t,true,'ld',SZ_BIG)}</span><span><span class="dt"><small>Featured — ${y}</small>${m}.${d}</span><h3>${esc(f.t)}</h3><p>${esc(cut(ex(f),110))}</p></span></button>`}
 $('evl').innerHTML=rest.map(p=>{const[y,m,d]=p.d.split('-');return `<li><button class="hov" data-i="${p.i}" data-ctx="ev"><span class="d"><small>${y}</small>${m}.${d}</span><span>${(()=>{const d=evDate(p);return d?`<em class="tg${d>=today?' on':''}">${d>=today?'開催予定':'開催済み'} · ${d.getMonth()+1}/${d.getDate()}</em>`:''})()}<strong>${esc(p.t)}</strong><p>${esc(cut(ex(p),80))}</p></span><span class="frame">${pic(p)}</span></button></li>`}).join('');}

/* ---------- events：件数 ---------- */
if($('evN'))$('evN').textContent=P.filter(p=>p.c==='イベント・大会').length;
/* ---------- access：今の営業状況（30秒ごとに更新） ---------- */
if($('aBig')){const box=$('aBig').closest('.now');const up=()=>{const s=shopNow();box.classList.toggle('open',s.open);$('aBig').textContent=s.open?'Open now':'Closed';
  const h=s.d.getHours()+s.d.getMinutes()/60;const nx=nextOpen(s.d);$('aSub').textContent=s.off?`本日は休業日です（${nx.txt} から）`:s.open?`本日は ${s.c}:00 まで営業しています`:(h<s.o?`本日は ${s.o}:00 からの営業です`:`本日の営業は終了しました（${nx.txt} から）`);
  const off=$('aOff');if(off){const ym=s.d.getFullYear()+'-'+String(s.d.getMonth()+1).padStart(2,'0');const mm=SD.m[ym];if(mm){const ds=[...SD.c].filter(k=>k.startsWith(ym)).sort().map(k=>+k.slice(8));const sp=Object.keys(SD.h).filter(k=>k.startsWith(ym)).sort().map(k=>`${+k.slice(8)}日 ${SD.h[k][0]}:00–${SD.h[k][1]}:00`);off.textContent=`${s.d.getMonth()+1}月の休業日：${ds.length?ds.join('・')+'日':'なし'}${sp.length?'／特別営業：'+sp.join('、'):''}`;off.hidden=false}}
  if(s.open)$('aBig').textContent='Open now';$('aClock').textContent=String(s.d.getHours()).padStart(2,'0')+':'+String(s.d.getMinutes()).padStart(2,'0');
  box.querySelectorAll('[data-d]').forEach(d=>d.classList.toggle('today',d.dataset.d.split(',').includes(String(s.dow))))};up();setInterval(up,30000)}
document.querySelectorAll('[data-sched]').forEach(b=>{if(SCHED){b.hidden=false;b.dataset.i=SCHED.i;b.dataset.ctx='all'}});
/* ---------- visit + instagram ---------- */
if($('vStatus')){const s=shopNow();const vs=$('vStatus');vs.classList.toggle('closed',!s.open);vs.querySelector('span').textContent=s.open?`Open now — ${s.c}:00まで`:(s.label);
 document.querySelectorAll('#hours tr').forEach(tr=>{if(tr.dataset.d.split(',').includes(String(s.dow)))tr.classList.add('today')});
 if(SCHED&&$('schedBtn')){const b=$('schedBtn');b.hidden=false;b.dataset.i=SCHED.i;b.dataset.ctx='all';b.textContent=`${SCHED.t}を見る`}
 }
if($('igg')){$('igg').innerHTML=P.filter(p=>!p.by).slice(0,6).map(p=>`<a href="${esc(p.u)}" aria-label="Instagramで見る：${esc(p.t)}"><span class="frame">${pic(p)}</span></a>`).join('');}

/* ---------- rails ---------- */
document.querySelectorAll('[data-rail-prev],[data-rail-next]').forEach(b=>b.addEventListener('click',()=>{const r=$(b.dataset.railPrev||b.dataset.railNext);r.scrollBy({left:(b.dataset.railPrev?-1:1)*r.clientWidth*.75,behavior:RM?'auto':'smooth'})}));
document.querySelectorAll('[data-prog]').forEach(f=>{const r=$(f.dataset.prog),i=f.querySelector('i');const up=()=>{const sw=r.scrollWidth,cw=r.clientWidth;f.hidden=sw<=cw+4;if(f.hidden)return;const w=cw/sw;i.style.width=w*100+'%';i.style.transform=`translateX(${r.scrollLeft/(sw-cw)*(1/w-1)*100}%)`};r.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);setTimeout(up,200)});

reveal('.sh,.bh,.cover,.ti,.rail>*,.mos figure,.chap li,.andy,.sc-txt>*,.cu article,.tm,.idx li,.bt,.evf,.evl li,.vg>div>*,.igg a,.cp,.st-head p,.lc,.sv,.bd figure,.cus>div,.goods,.pg>*');
reveal('.wipe');reveal('.lines');

/* チームの映像：ライダーごとの場面（映像内の名前の表示に合わせた秒数）。名前を選ぶとその場面から再生し、再生中のライダー名を表示 */
if($('tmvid')){const v=$('tmvid'),w=$('tmvc');
 const SEG=[[0,'MITSUYOSHI'],[3.5,'AIRI'],[12.8,'YUGO'],[18.6,'MITSUYOSHI'],[22.7,'AIRI'],[26.5,'RAY'],[31.1,'YUGO'],[35.4,'RAY'],[38.5,'YUGO']];
 const first=n=>SEG.find(s=>s[1]===n)[0];const tc=t=>`0:${String(Math.floor(t)).padStart(2,'0')}`;
 $('tmvCh').innerHTML=RIDERS.map((r,j)=>`<li><button type="button" data-seek="${first(r[0])}" data-n="${r[0]}"><small>${String(j+1).padStart(2,'0')}</small><b>${r[0]}</b><span>${tc(first(r[0]))}</span></button></li>`).join('');
 const now=()=>{const t=v.currentTime;let n=SEG[0][1];SEG.forEach(s=>{if(t>=s[0])n=s[1]});if($('tmvNow').textContent!==n){$('tmvNow').textContent=n;$('tmvCh').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.n===n))}};
 v.addEventListener('timeupdate',now);
 const seek=t=>{w.dataset.user='';const go=()=>{try{v.currentTime=t}catch(e){}now()};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true});w._play&&w._play()};
 $('tmvCh').addEventListener('click',e=>{const b=e.target.closest('[data-seek]');if(b)seek(+b.dataset.seek)});
 window.RS_SEEK=(name)=>{$('movie').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});seek(first(name))};}
