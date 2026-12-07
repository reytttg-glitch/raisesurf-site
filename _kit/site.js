/* shared: data, helpers, header, menu, modal, reveal */
const CUT=new Date();CUT.setFullYear(CUT.getFullYear()-1);
const P=JSON.parse(document.getElementById('data').textContent).filter(p=>new Date(p.d)>=CUT).sort((a,b)=>b.d.localeCompare(a.d)).map((p,i)=>({...p,i}));
const LOGO={"ROCKHOPPER":"img/brand/rockhopper.png","OBEY":"img/brand/obey.png","POLER":"img/brand/poler.png","O'NEILL":"img/brand/oneill.png","4DIMENSIONS":"img/brand/4dimensions.png","SPE-X":"img/brand/spex.png","CHANNEL ISLANDS":"img/brand/channelislands.png","FCS":"img/brand/fcs.png","Db":"img/brand/db.png","POST GENERAL":"img/brand/postgeneral.png","FREEWATERS":"img/brand/freewaters.png","SEXWAX":"img/brand/sexwax.png","AGILITY":"img/brand/agility.png","DECANT":"img/brand/decant.png","STANCE":"img/brand/stance.png","OPTIMISTIC":"img/brand/optimistic.png","RAINBOW SANDALS":"img/brand/rainbowsandals.png","CREATURES":"img/brand/creatures.png","MEVIUS":"img/brand/mevius.png","VIRTURE":"img/brand/virture.png","RAISE SURFBOARDS":"img/brand/raiseboard.png","RAISE WETSUITS":"img/brand/raiseboard.png","RAISE ORIGINAL":"img/brand/raise.jpg"};
const PAD=new Set(['ROCKHOPPER','RAISE SURFBOARDS','RAISE WETSUITS']);
const CATS=[['ウエットスーツ','WETSUITS'],['サーフボード','SURFBOARDS'],['アパレル','APPAREL'],['ギア・雑貨','GEAR & GOODS'],['イベント・大会','EVENTS'],['スクール・ライダー','SCHOOL & RIDERS'],['お知らせ','NEWS']];
const EN=Object.fromEntries(CATS);
const RIDERS=[['MITSUYOSHI','mitsuyoshi.nakamura.5','r_mitsu','42% 50%'],['AIRI','airi_surf_','r_airi','62% 40%'],['RAY','ray.surf','r_rei','58% 45%'],['YUGO','yuugo2459','r_yugo','50% 25%']];
const IG='https://www.instagram.com/raisesurf/',MAP='https://maps.app.goo.gl/u7Rg5p1ma2siDhhj6',SITE='https://reytttg-glitch.github.io/raisesurf-site/';
const esc=x=>String(x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=new Date();today.setHours(0,0,0,0);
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
const live=p=>p.e&&new Date(p.e)>=today;
const days=p=>Math.round((new Date(p.e)-today)/864e5);
const meta=(p,n)=>`<span class="meta">${n?`<span>${n}</span>`:''}<span>${esc(md(p.d))}</span>${p.b?`<b>${esc(p.b)}</b>`:''}<span>${esc(EN[p.c]||p.c)}</span></span>`;
const card=(p,ctx='grid')=>`<button class="card hov" data-i="${p.i}" data-ctx="${ctx}"><span class="frame">${pic(p)}${live(p)?'<span class="flag">NOW ON</span>':p.v?'<span class="flag v">VIDEO</span>':''}</span>${meta(p)}<h3>${esc(p.t)}</h3></button>`;
const bc={};P.forEach(p=>{if(p.b)bc[p.b]=(bc[p.b]||0)+1});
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
function shopNow(){const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Tokyo'}));const hol=jpHol(d);const dow=hol?0:d.getDay();const[o,c]=HOURS[dow];const h=d.getHours()+d.getMinutes()/60;const open=h>=o&&h<c;return{open,d,o,c,hol,dow,label:open?`OPEN NOW · ${c}:00まで`:(h<o?`本日 ${o}:00 OPEN`:'本日の営業は終了'),short:open?'営業中':(h<o?`${o}:00 OPEN`:'CLOSED')}}
const SCHED=P.find(p=>/営業スケジュール/.test(p.t));

/* header */
{const hd=$('hd'),solidAfter=hd.dataset.solid?0:1;if(!solidAfter)hd.classList.add('solid');let ly=scrollY,tk=0;const hero=document.querySelector('[data-hero]');const abar=$('abar');
 const v=$('visitBtn');if(v){const s=shopNow();v.classList.toggle('closed',!s.open);v.querySelector('span').textContent=s.open?'営業中・来店':'来店・アクセス'}
 const upd=()=>{tk=0;const y=scrollY,H=hd.offsetHeight;const past=hero?hero.getBoundingClientRect().bottom<H:y>8;
  if(solidAfter)hd.classList.toggle('solid',past);
  const menuOpen=$('menu').classList.contains('open');
  if(y>ly+4&&y>innerHeight*.9&&!menuOpen)hd.classList.add('hide');else if(y<ly-4||y<innerHeight*.5)hd.classList.remove('hide');
  document.documentElement.style.setProperty('--hdv',hd.classList.contains('hide')?'0px':H+'px');ly=y;
  if(abar)abar.classList.toggle('show',y>innerHeight*.6);
  document.querySelectorAll('.nav [data-s]').forEach(l=>{const s=$(l.dataset.s);if(!s)return;const r=s.getBoundingClientRect();l.classList.toggle('on',r.top<innerHeight*.4&&r.bottom>innerHeight*.4)})};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd();}

/* menu */
{const m=$('menu'),b=$('burger');const set=o=>{m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('menuX').focus(),50);else b.focus({preventScroll:true})};
 b.addEventListener('click',()=>set(true));$('menuX').addEventListener('click',()=>set(false));
 m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open'))set(false)});}

/* modal */
let CTX=[],CUR=-1;
const CTXS={latest:()=>P.slice(0,12),now:()=>P.filter(live),ev:()=>P.filter(p=>p.c==='イベント・大会'),all:()=>P};
function openPost(i,c){const f=(window.CTXS_EXTRA&&window.CTXS_EXTRA[c])||CTXS[c]||CTXS.all;CTX=f();if(!CTX.some(p=>p.i===i))CTX=P;CUR=CTX.findIndex(p=>p.i===i);showPost();const d=$('dlg');if(!d.open){d.showModal?d.showModal():d.setAttribute('open','')}document.body.style.overflow='hidden'}
function showPost(){const p=CTX[CUR];if(!p)return;const im=$('dImg');im.src=src(p);im.alt=p.t;$('dT').textContent=p.t;$('dX').textContent=p.x;$('dLink').href=p.u;
 $('dMeta').innerHTML=`<span>${esc(dot(p.d))}</span>${p.b?`<b>${esc(p.b)}</b>`:''}<span>${esc(EN[p.c]||p.c)}</span>${p.by?`<span>@${esc(p.by)}</span>`:''}`;
 $('dB').innerHTML=p.b?`<a class="chip" href="${searchURL({b:p.b})}">${esc(p.b)} の投稿をすべて見る →</a>`:'';
 $('dCount').textContent=`${String(CUR+1).padStart(2,'0')} / ${String(CTX.length).padStart(2,'0')}`;
 $('dPrev').hidden=CUR<=0;$('dNext').hidden=CUR>=CTX.length-1;document.querySelector('.mt').scrollTop=0}
function closePost(){if($('dlg').open)$('dlg').close();document.body.style.overflow=''}
$('dPrev').addEventListener('click',()=>{if(CUR>0){CUR--;showPost()}});
$('dNext').addEventListener('click',()=>{if(CUR<CTX.length-1){CUR++;showPost()}});
$('dClose').addEventListener('click',closePost);
$('mw').addEventListener('click',e=>{if(e.target===$('mw'))closePost()});
$('dlg').addEventListener('close',()=>{document.body.style.overflow=''});
document.addEventListener('keydown',e=>{if(!$('dlg').open)return;if(e.key==='ArrowLeft')$('dPrev').click();if(e.key==='ArrowRight')$('dNext').click()});
{let sx=0,sy=0;const m=document.querySelector('.mimg');m.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});m.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))(dx<0?$('dNext'):$('dPrev')).click()},{passive:true})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;e.preventDefault();openPost(+t.dataset.i,t.dataset.ctx)});

/* image fit (flyers / tall images are shown whole) + fade-in */
{const fit=i=>{if(!i.naturalWidth)return;i.classList.remove('ld');const r=i.naturalWidth/i.naturalHeight;if(i.closest('.card,.fitme'))i.classList.toggle('fit',r<.7||r>1.05)};
 document.addEventListener('load',e=>{const t=e.target;if(t.tagName==='IMG'&&t.classList.contains('ld'))fit(t)},true);
 document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG')t.classList.remove('ld')},true);
 const sweep=()=>document.querySelectorAll('img.ld').forEach(i=>{if(i.complete)fit(i)});
 new MutationObserver(sweep).observe(document.body,{childList:true,subtree:true});sweep();}

/* reveal */
function reveal(sel){if(!('IntersectionObserver' in window)||RM)return;const io=window.__io||(window.__io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'}));
 document.querySelectorAll(sel).forEach((el,i)=>{if(el.classList.contains('rv')||el.dataset.rv)return;if(!el.classList.contains('wipe')&&!el.classList.contains('lines'))el.classList.add('rv');el.dataset.rv=1;if(!el.style.transitionDelay)el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}
document.querySelectorAll('.y').forEach(e=>e.textContent=new Date().getFullYear());
