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
