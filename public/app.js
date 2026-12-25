// Smart Casual game logic. The same seed always deals the same questions, which is what makes challenge links fair.
{
// config.js (standalone build) can set the public address and the round length
const CFG=window.SC||null,N=CFG?.len==5?5:20,WORDS={en:['Twenty','Five'],zh:['二十道','五道'],tw:['二十道','五道'],ko:['스무 문제','다섯 문제'],es:['Veinte','Cinco'],fr:['Vingt','Cinq'],pt:['Vinte','Cinco'],hi:['बीस','पाँच']};
const count=(e,k='')=>{window.track?.(e,k,N,L);if(CFG?.count)try{navigator.sendBeacon('/e',JSON.stringify({e,k:String(k),n:N,l:L}))}catch{}}; // anonymous totals only
const LINK=CFG?(CFG.link||location.origin+location.pathname):'https://claude.ai/artifact/53BzddmwygevfZwB5XSG5q';
const $=i=>document.getElementById(i),qa=(s,r=document)=>[...r.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const LANGS={en:'English',zh:'简体中文',tw:'繁體中文',ja:'日本語',ko:'한국어',es:'Español',fr:'Français',pt:'Português',hi:'हिन्दी',ar:'العربية'};
const HL={en:'en',zh:'zh-Hans',tw:'zh-Hant',ja:'ja',ko:'ko',es:'es',fr:'fr',pt:'pt',hi:'hi',ar:'ar'};
const FONT={zh:['Noto Sans SC','Noto+Sans+SC:wght@500;900'],tw:['Noto Sans TC','Noto+Sans+TC:wght@500;900'],ko:['Black Han Sans','Black+Han+Sans'],hi:['Baloo 2','Baloo+2:wght@500;800'],ar:['Lalezar','Lalezar']};
const PRIZE=N==5?[50000,100000,150000,250000,450000]:[500,1000,1500,2500,4500,5000,8000,12000,15000,20000,25000,30000,40000,55000,80000,90000,110000,130000,160000,210000];
const LIMIT=25,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=()=>innerWidth>=1000;
const presenter=location.hash=='#presenter';
const KEY=N==5?'smartcasual5':'smartcasual';let store={lang:null,cfg:mk(1,0,0,3,0,0,1,1,0,1,0),venue:0,name:'',seen:[],best:0,won:0,mute:0};
try{Object.assign(store,JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('smartcasual')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch{}};
let L='en',U=UI.en,Q=null,G=null,view='home',V0,dare=null;
const len=x=>N==20?x:x.replace(/(?<!\d)20(?!\d)/g,N).replace(...(WORDS[L]||['','']));
const t=(k,o={})=>len(U[k]||UI.en[k]||k).replace(/\{(\w)\}/g,(_,c)=>o[c]??''),num=n=>n.toLocaleString(L=='ar'?'ar-EG-u-nu-latn':HL[L]);
const who=()=>store.name||{zh:'你',tw:'你',ja:'あなた',ko:'플레이어',es:'Tú',fr:'Toi',pt:'Você',hi:'आप',ar:'أنت'}[L]||'You';

/* ---- language ---- */
async function setLang(l,first){L=UI[l]?l:'en';U=UI[L];store.lang=L;save();const h=document.documentElement;h.lang=HL[L];h.style.setProperty('--dw',{zh:900,tw:900,hi:800}[L]||400);h.dir=L=='ar'?'rtl':'ltr';
 if(FONT[L]){const[n,q]=FONT[L];if(!CFG&&!$('f-'+L)){const k=document.createElement('link');k.id='f-'+L;k.rel='stylesheet';k.href=`https://fonts.googleapis.com/css2?family=${q}&display=swap`;document.head.append(k)}h.style.setProperty('--disp',`'${n}',Rubik,'Noto Sans CJK SC',sans-serif`);}else h.style.setProperty('--disp',"'Dela Gothic One',Rubik,'Arial Black',sans-serif");
 qa('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('lang').value=L;$('lang').setAttribute('aria-label',t('language'));$('mute').setAttribute('aria-label',t('sound'));$('quit').setAttribute('aria-label',t('quit'));$('nick').placeholder=t('yourname');$('nick').setAttribute('aria-label',t('yourname'));
 try{Q=await(await fetch(`q-${L}.json`)).json()}catch{if(L!='en'&&!Q)Q=await(await fetch('q-en.json')).json()}
 drawPlaces();drawTabs();drawDare();stats();if(!first){if(view=='quiz')paintQ(true);if(view=='over')paintOver();if(view=='win')$('winN').textContent=t('jsub',{n:who()});if(!$('studio').hidden)openStudio()}}
$('lang').innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');$('lang').onchange=e=>setLang(e.target.value);

/* ---- stage, camera, figures ---- */
const stage=$('stage');let me,host,npc=[],vb={x:400,y:200,w:700,h:700},goal=null,cur=null;
const NS='http://www.w3.org/2000/svg',halo=document.createElement('style');halo.textContent=HALO;document.head.append(halo);
function setScene(i){V0=VK[i];const v=V[V0];document.body.style.background=v.bg;stage.innerHTML=`<g id="bk">${v.draw()}</g><g id="ppl"></g><g id="seat">${stool(700)}</g><g id="stars"></g><g id="doo"></g><g id="fr"></g>`;
 const b=$('ppl');npc=v.npc.map(([x,y,s,pose,c,f],j)=>{const w=document.createElementNS(NS,'g');w.setAttribute('class','who');if(pose=='sit')w.innerHTML=`<g transform="translate(${x},${y}) scale(${s}) translate(0,-770)">${stool(0)}</g>`;const r=new Rig(c,{x,y,s,pose,flip:f,t0:j*2.3,helmet:v.helmet});r.who=w;w.append(r.g);b.append(w);return r});
 host=new Rig(dare&&!G?dare.cfg:v.host,{x:966,y:770,flip:1,pose:dare&&!G?'wave':'listen',t0:1,helmet:v.helmet});me=new Rig(store.cfg,{x:700,y:770,pose:'sit',helmet:v.helmet});$('stars').append(host.g,me.g)}
function free(){const s=qa('.sheet').find(e=>!e.hidden),r=s?.getBoundingClientRect(),W=innerWidth,H=innerHeight;let top=view=='quiz'?104:view=='home'?($('logo').getBoundingClientRect().bottom+8):64;if(!s)return{l:0,t:top,r:W,b:H};
 if(wide())return document.documentElement.dir=='rtl'?{l:r.right,t:top,r:W,b:H-30}:{l:0,t:top,r:r.left,b:H-30};return{l:0,t:top,r:W,b:H-r.height-22}}
const BOX={home:[560,330,480,470],quiz:[560,330,480,470],closet:[560,330,290,470],over:[570,330,470,470],win:[380,330,860,740],none:[440,300,620,520]};
function aim(ms=600){const f=free(),b=BOX[view]||BOX.home,fw=f.r-f.l,fh=Math.max(76,f.b-f.t),k=Math.max(b[2]/fw,b[3]/fh),w=innerWidth*k,h=innerHeight*k,cx=b[0]+b[2]/2,cy=b[1]+b[3];const g={x:cx-(f.l+fw/2)*k,y:cy-f.b*k,w,h};goal={a:{...vb},b:g,t:performance.now(),ms:calm?1:ms}}
// nobody is ever half hidden: a figure that a card or the screen edge would cut into steps out of the scene
function clear(){const c=qa('.sheet').find(e=>!e.hidden)?.getBoundingClientRect(),k=innerWidth/vb.w,hid=(x,y,s)=>{const X=(x-vb.x)*k,b=(y+14-vb.y)*k,t=(y-355*s-vb.y)*k,w=100*s*k,e=62*s*k;return X-e<0||X+e>innerWidth||(!!c&&X+w>c.left-10&&X-w<c.right+10&&b>c.top-10&&t<c.bottom+10)};
 for(const r of npc)r.who?.classList.toggle('out',hid(r.x,r.y,r.s));const f=free();$('stars')?.classList.toggle('out',!!c&&f.b-f.t<76);$('seat')?.classList.toggle('out',!!c&&f.b-f.t<76)}
addEventListener('resize',()=>aim(1));const ro=new ResizeObserver(()=>aim(260));qa('.sheet').forEach(e=>ro.observe(e));
let last=0,fr=0,clockT=0;
function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;fr++;const T=calm?.5:now/1000;
 if(goal){let p=Math.max(0,Math.min(1,(now-goal.t)/goal.ms)),e=1-(1-p)**3;for(const k of'xywh')vb[k]=goal.a[k]+(goal.b[k]-goal.a[k])*e;stage.setAttribute('viewBox',`${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);if(p>=1)goal=null}
 const k=calm?1:1-Math.exp(-dt*11);if(me){me.step(T,k);host?.g.isConnected&&host.step(T,k);if(fr%5==0&&stage.firstChild)clear();if(fr%3==0)npc.forEach(r=>r.step(T,calm?1:.4))}
 if(walk){walk.p=Math.min(1,walk.p+dt/1.5);me.x=80+620*walk.p;if(walk.p>=1){walk.done();walk=null}}
 if($('say').classList.contains('on')){const s=innerWidth/vb.w,el=$('say'),x=Math.max(8,Math.min(innerWidth-el.offsetWidth-8,(sayAt-vb.x)*s-el.offsetWidth/2)),y=Math.max(98,(415-vb.y)*s-el.offsetHeight-8);el.style.transform=`translate(${x}px,${y}px)`}
 if(G&&G.live){G.left-=dt;const c=$('clock');c.firstChild.style.transform=`scaleX(${Math.max(0,G.left/G.max)})`;const hot=G.left<6;c.classList.toggle('hot',hot);if(hot&&Math.ceil(G.left)!=clockT){clockT=Math.ceil(G.left);if(clockT>0)Snd.fx('tick')}if(G.left<=0)answer(-1)}
 confetti(dt);requestAnimationFrame(loop)}
let walk=null,sayAt=966,sayTm;function say(s,ms=2600,at=966){const f=free();if(view=='quiz'&&!wide()&&f.b-f.t<210)return;sayAt=at;const e=$('say');e.textContent=s;e.classList.add('on');clearTimeout(sayTm);sayTm=setTimeout(()=>e.classList.remove('on'),ms)}
function doodles(ok){const g=$('doo');if(!g)return;if(!ok){g.innerHTML=`<g class="doo" transform="translate(700,395)"><path pathLength="1" d="${RAIN}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;setTimeout(()=>g.innerHTML='',2600);return}
 g.innerHTML=[[585,470],[600,590],[690,372],[812,450],[820,600],[560,380],[850,360]].map(([x,y],i)=>`<g class="doo" transform="translate(${x},${y}) scale(${.7+Math.random()*.5}) rotate(${Math.random()*30-15})"><path pathLength="1" style="animation-delay:${i*.06}s" d="${DOODLES[Math.floor(Math.random()*DOODLES.length)]}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('');setTimeout(()=>g.innerHTML='',2400)}
const fx=$('fx'),fc=fx.getContext('2d');let bits=[],rain=0;
function burst(n,x=innerWidth/2,y=innerHeight*.3){if(calm)return;for(let i=0;i<n;i++)bits.push({x,y,vx:(Math.random()-.5)*900,vy:-Math.random()*700-100,r:Math.random()*6,s:6+Math.random()*9,c:['#e5382c','#f4b52a','#1f3be0','#fff','#f39ab4'][i%5]})}
function confetti(dt){if(rain>0){rain-=dt;for(let i=0;i<4;i++)bits.push({x:Math.random()*innerWidth,y:-12,vx:(Math.random()-.5)*80,vy:120,r:Math.random()*6,s:7+Math.random()*9,c:['#e5382c','#f4b52a','#fff','#f39ab4','#8fc9e8'][i]})}
 if(!bits.length){if(fx.width>1)fx.width=fx.height=1;return}if(fx.width!=innerWidth||fx.height!=innerHeight){fx.width=innerWidth;fx.height=innerHeight}fc.clearRect(0,0,fx.width,fx.height);
 bits=bits.filter(b=>b.y<innerHeight+20);for(const b of bits){b.vy+=620*dt;b.vy=Math.min(b.vy,330);b.vx*=.985;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=6*dt;fc.save();fc.translate(b.x,b.y);fc.rotate(b.r);fc.scale(1,Math.cos(b.r*1.7));fc.fillStyle=b.c;fc.fillRect(-b.s/2,-b.s/3,b.s,b.s*.66);fc.restore()}}

function show(v){view=v;for(const i of['home','closet','quiz','over','win'])$(i).hidden=i!=v;$('logo').hidden=v!='home';$('prog').hidden=v!='quiz';$('quit').hidden=!['quiz','closet'].includes(v);$('purse').hidden=v!='quiz';document.body.dataset.v=v;aim();}

/* ---- home and closet ---- */
const uri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s),thumbs={};
const thumb=k=>thumbs[k]??=uri(`<svg xmlns="${NS}" viewBox="${k=='moon'?'700 -120 760 520':k=='coffee'?'960 170 560 383':'420 20 860 588'}" width="236" height="150">${V[k].draw()}</svg>`);
function drawPlaces(){$('places').innerHTML=VK.map((k,i)=>`<button data-i="${i}" aria-pressed="${i==store.venue}"><img src="${thumb(k)}" alt=""><span>${esc(U.venues[i])}</span></button>`).join('')}
$('places').onclick=e=>{const b=e.target.closest('button');if(!b)return;Snd.unlock();Snd.fx('tap');store.venue=+b.dataset.i;save();qa('#places button').forEach(x=>x.setAttribute('aria-pressed',x==b));setScene(store.venue);aim(1);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
function stats(){$('rec').textContent=store.best||store.seen.length?`${t('best',{s:store.best})}  ·  ${t('ofseen',{k:store.seen.length})}`:t('play_money')}
function drawDare(){$('dare').hidden=!dare;if(dare){$('dare').textContent=t('chIn',{n:dare.name||{zh:'你的朋友',tw:'你的朋友',ja:'友だち',ko:'친구',es:'Alguien',fr:'Un ami',pt:'Alguém',hi:'एक दोस्त',ar:'صديق'}[L]||'A friend',s:dare.score});$('play').textContent=t('chBtn')}}
const TABS=[['hair','t_hair'],['top','t_top'],['bot','t_bot'],['head','t_head'],['face','t_face'],['hand','t_hand'],['music','t_music'],['col','t_col']];let tab='hair';
function drawTabs(){$('tabs').innerHTML=TABS.map(([k,l])=>`<button role="tab" data-k="${k}" aria-selected="${k==tab}">${esc(t(l))}</button>`).join('');drawOpts()}
const mini=(c,box)=>{const r=new Rig(c,{halo:false,pose:c.hand?'idle':'idle'});r.step(.3,1);return`<svg viewBox="${box}">${r.g.outerHTML}</svg>`};
const BX={hair:'-66 -350 136 158',head:'-62 -354 136 130',face:'-36 -330 84 84',top:'-74 -262 150 160',bot:'-80 -164 160 180',hand:'-60 -350 180 360'};
const MN={lofi:'Lo-fi',disco:'Disco',jazz:'Jazz',synth:'Synthwave',bossa:'Bossa',chip:'8-bit'};
function drawOpts(){const o=$('opts'),c=store.cfg;if(tab=='col'){o.innerHTML=[['skin','c_skin'],['hairC','c_hair'],['topC','c_top'],['botC','c_bot']].map(([k,l])=>`<div class="sws"><b>${esc(t(l))}</b>${listOf(k).map((h,i)=>`<button data-k="${k}" data-i="${i}" style="background:${h}" aria-label="${esc(t(l))} ${i+1}" aria-pressed="${c[k]==i}"></button>`).join('')}</div>`).join('');return}
 o.innerHTML=OPT[tab].map((n,i)=>`<button data-k="${tab}" data-i="${i}" aria-label="${esc(t(TABS.find(x=>x[0]==tab)[1]))} ${i+1}" aria-pressed="${c[tab]==i}" ${n=='crown'&&!store.won?'disabled':''}>${tab=='music'?MN[n]:mini({...c,...(tab=='hair'?{head:0}:{}),...(['hair','head','face'].includes(tab)?{hand:0}:{}),[tab]:i},BX[tab])}</button>`).join('')}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.k;drawTabs()}};
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;Snd.unlock();const k=b.dataset.k;store.cfg={...store.cfg,[k]:+b.dataset.i};save();const y=$('opts').scrollTop;drawOpts();$('opts').scrollTop=y;$('opts').querySelector(`[data-k="${k}"][data-i="${b.dataset.i}"]`).focus({preventScroll:true});me.set(store.cfg);if(k=='music'){Snd.play(OPT.music[store.cfg.music]);me.pose='dance'}else{Snd.fx('tap');me.pose=k=='hand'?'idle':k=='head'||k=='face'?'wave':'idle'}};
$('rand').onclick=()=>{Snd.unlock();const c={};for(const k of KEYS){const n=listOf(k).length;c[k]=Math.floor(Math.random()*n)}if(OPT.head[c.head]=='crown'&&!store.won)c.head=1;if(Math.random()<.5)c.botC=1;store.cfg=c;save();me.set(c);me.pose='cheer';setTimeout(()=>view=='closet'&&(me.pose='idle'),900);Snd.fx('right');drawOpts()};
$('nick').value=store.name;$('nick').oninput=e=>{store.name=e.target.value.trim();save()};
$('toCloset').onclick=()=>{Snd.unlock();show('closet');$('seat').style.display='none';host.g.style.display='none';me.pose='wave';Snd.play(OPT.music[store.cfg.music]);setTimeout(()=>view=='closet'&&me.pose=='wave'&&(me.pose='idle'),1600);drawOpts()};
const goHome=()=>{G=null;keep();Snd.stop();$('dim').classList.remove('on');setScene(store.venue);show('home');stats();drawPlaces()};
$('okLook').onclick=()=>{Snd.fx('right');goHome()};
$('quit').onclick=goHome;
$('mute').onclick=()=>{store.mute=store.mute?0:1;save();muteUI()};function muteUI(){Snd.mute(store.mute);$('mute').setAttribute('aria-pressed',!!store.mute);$('wav').setAttribute('d',store.mute?'M16 7l6 8M22 7l-6 8':'M17 7q3 4 0 8M20 4q5 7 0 14')}

/* ---- dealing questions ---- */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let r=Math.imul(s^s>>>15,1|s);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function deal(seed){const f=mix([...Array(20).keys()],rng(seed));return N==5?f.slice(0,5).map((x,i)=>x*3+[0,0,1,1,2][i]):f.map((x,i)=>x*3+(i<7?0:i<14?1:2))} // one per field, easy to hard
function newSeed(){let best=1e9,out=1;const seen=new Set(store.seen);for(let i=0;i<120;i++){const s=1+Math.floor(Math.random()*2e9),d=deal(s),v=d.filter(q=>VIZ[q]).length,c=d.filter(q=>seen.has(q)).length*3+Math.max(0,(N==5?3:7)-v);if(c<best){best=c;out=s}}return out}
const orderOf=(q)=>mix([0,1,2,3],rng(G.seed+q*7919));
const keep=()=>{};

/* ---- the quiz ---- */
$('play').onclick=()=>start(dare?.seed);$('again').onclick=()=>{dare=null;start()};$('again2').onclick=()=>{dare=null;goHome()};
function start(seed){Snd.unlock();muteUI();G={seed:seed||newSeed(),i:0,hearts:3,coins:0,log:[],aid:{half:1,time:1,swap:1},live:false,vs:dare&&seed?dare:null};G.list=deal(G.seed);count('start',VK[store.venue]);if(G.vs)count('dare');setScene(store.venue);
 if(G.vs){const r=new Rig(G.vs.cfg,{x:1130,y:770,s:.92,flip:1,pose:'listen',t0:2,helmet:V[V0].helmet});r.who=document.createElementNS(NS,'g');r.who.setAttribute('class','who');r.who.append(r.g);$('ppl').append(r.who);npc.push(r)}
 Snd.play(OPT.music[store.cfg.music]);view='none';for(const i of['home','closet','quiz','over','win'])$(i).hidden=true;$('logo').hidden=true;$('prog').hidden=true;$('quit').hidden=true;aim(900);
 me.pose='walk';me.c=null;me.x=80;host.pose='wave';say(t('welcome',{n:store.name||{en:'Hey',zh:'嘿',tw:'嘿',ja:'ようこそ',ko:'손',es:'Hola',fr:'Salut',pt:'Oi',hi:'नमस्ते',ar:'أهلًا'}[L]}),2600);
 walk={p:calm?1:0,done(){me.pose='cheer';burst(40,innerWidth*.4);setTimeout(()=>{if(!G)return;me.pose='sit';show('quiz');ask()},650)}}}
const cur1=()=>G.list[G.i];
function ask(){$('quiz').classList.remove('rv');const q=cur1();G.left=G.max=LIMIT;G.done=null;G.cut=[];G.live=true;clockT=0;if(!store.seen.includes(q)){store.seen.push(q);save()}Snd.duck(true);me.pose=G.i%3==1?'think':'sit';host.pose='talk';setTimeout(()=>G&&G.live&&(host.pose='listen'),2200);setTimeout(()=>G&&G.live&&(me.pose='think'),3200);if(G.i==N-1)say(t('last'),3000);paintQ();$('quiz').scrollTop=0}
const heart=(on)=>`<svg viewBox="0 0 24 22" class="${on?'':'off'}"><path d="M12 20C-2 10 3 2 7 2q4 0 5 4 1-4 5-4c4 0 9 8-5 18z" fill="#e5382c" stroke="#16120f" stroke-width="3" stroke-linejoin="round"/></svg>`;
function paintQ(keepViz){const q=cur1(),row=Q[q],f=Math.floor(q/3);$('num').textContent=`${G.i+1}/${N} · ${U.fields[f]}`;$('hearts').innerHTML=[0,1,2].map(i=>heart(i<G.hearts)).join('');$('hearts').setAttribute('aria-label',G.hearts+'/3');
 $('purse').textContent=`${num(G.coins)} ${t('coins')}`;
 $('prog').innerHTML=PRIZE.map((_,i)=>`<i class="${G.log[i]?(G.log[i].ok?'ok':'no'):i==G.i?'now':''}${(i+1)%5==0&&i<N-1?' cp':''}${G.vs&&Math.min(N-1,G.vs.score)==i?' vs':''}"></i>`).join('')+`<svg viewBox="0 0 40 34"><path d="M4 30L2 8l10 8 8-14 8 14 10-8-2 22z" fill="#f4b52a" stroke="#16120f" stroke-width="4" stroke-linejoin="round"/></svg>`;
 if(!keepViz||!$('viz').firstChild){const v=VIZ[q];$('viz').hidden=!v;$('viz').innerHTML=v?`<svg viewBox="0 0 320 160" aria-hidden="true">${v()}</svg>`:'';$('viz').classList.remove('done');if(calm)$('viz').firstChild?.pauseAnimations?.()}
 $('ask').textContent=row[0];const o=orderOf(q),a=$('ans');a.className=o.every(i=>row[i+1].length<=(/zh|tw|ja|ko/.test(L)?8:15))?'two':'';
 a.innerHTML=o.map((i,n)=>`<button data-i="${i}" class="${G.cut.includes(i)?'gone':''}${presenter&&i==0?' tip':''}" ${G.cut.includes(i)?'disabled':''}>${esc(row[i+1])}</button>`).join('');
 qa('#aids button').forEach(b=>b.disabled=!G.aid[b.dataset.a]);$('fact').hidden=true;$('nextQ').hidden=true;$('aids').hidden=false;$('nextQ').textContent=t('next');if(G.done!=null)reveal()}
$('ans').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled&&G?.live)answer(+b.dataset.i)};
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
function answer(i){if(!G.live)return;G.live=false;const ok=i==0,tk=Math.min(G.max,G.max-G.left);G.done=i;G.log.push({q:cur1(),ok,t:tk});Snd.duck(false);
 if(ok){G.coins+=PRIZE[G.i];Snd.fx('right');me.pose='cheer';host.pose='wave';doodles(1);burst(26,innerWidth*(wide()?.3:.45));G.msg=pickOne(['right1','right2','right3'])}
 else{G.hearts--;Snd.fx('wrong');me.pose='sad';host.pose='shrug';doodles(0);G.msg=i<0?'late':pickOne(['wrong1','wrong2'])}
 G.up=ok||G.hearts?(G.i+1)%5==0&&G.i<N-1:0;if(G.up){if(G.hearts<3)G.hearts++,G.plus=1;else G.plus=0;Snd.fx('round');rain=1.1}
 say(t(G.msg),2400);paintQ(true);setTimeout(()=>G&&view=='quiz'&&!G.live&&G.done!=null&&(me.pose=ok?'dance':'sit'),1500)}
const CK='<svg viewBox="0 0 20 20"><path d="M3 11l5 5 9-12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',XX='<svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
function reveal(){$('quiz').classList.add('rv');const a=$('ans');a.classList.add('shut');qa('button',a).forEach(b=>{b.disabled=true;const i=+b.dataset.i;if(i==0){b.classList.add('yes');b.insertAdjacentHTML('beforeend',CK)}else if(i==G.done){b.classList.add('nah');b.insertAdjacentHTML('beforeend',XX)}});
 $('viz').classList.add('done');const f=$('fact');f.hidden=false;f.firstChild.textContent=G.up?`${t('round',{r:(G.i+1)/5})}${G.plus?' · '+t('lifeback'):''}`:t(G.msg);f.lastChild.textContent=Q[cur1()][5];$('aids').hidden=true;$('nextQ').hidden=false;$('nextQ').focus({preventScroll:true})}
$('nextQ').onclick=()=>{Snd.fx('tap');$('say').classList.remove('on');if(!G.hearts)return over();if(G.i==N-1)return jackpot();G.i++;G.done=null;ask()};
$('aids').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||!G?.live)return;const k=b.dataset.a;G.aid[k]=0;Snd.fx('coin');if(k=='half'){G.cut=mix([1,2,3],Math.random).slice(0,2);paintQ(true)}if(k=='time'){G.left+=15;G.max=Math.max(G.max,G.left);paintQ(true)}if(k=='swap'){const q=cur1(),f=Math.floor(q/3)*3;G.list[G.i]=f+(q%3+1)%3;ask()}};
addEventListener('keydown',e=>{if(view!='quiz'||!G||!$('studio').hidden||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const n='1234'.indexOf(e.key);if(n>=0&&G.live)qa('#ans button')[n]?.click()});

/* ---- results ---- */
const PC=['#1f3be0','#e5382c','#f4b52a','#1c7a57','#f39ab4'];
function flower(log,s=200){let o='';for(let i=0;i<N;i++){const l=log[i],R=!l?34:l.ok?38+(1-Math.min(1,l.t/LIMIT))*54:34,w=(l?.ok?11:7)*(N==5?2.2:1);o+=`<path transform="rotate(${i*360/N} 100 100)" d="M100,${100-9} C${100-w},${100-R*.45} ${100-w},${100-R} 100,${100-R-4} C${100+w},${100-R} ${100+w},${100-R*.45} 100,91Z" fill="${!l?'#fffdf7':l.ok?PC[Math.floor(l.q/3)%5]:INK}" stroke="${l?INK:'#b9b0a0'}" stroke-width="2.6"/>`}return`<svg xmlns="${NS}" viewBox="0 0 200 200" width="${s}" height="${s}">${o}<circle cx="100" cy="100" r="15" fill="#fff" stroke="${INK}" stroke-width="3.4"/><circle cx="95" cy="98" r="2.2" fill="${INK}"/><circle cx="105" cy="98" r="2.2" fill="${INK}"/><path d="M94,104 q6,5 12,0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></svg>`}
const okN=()=>G.log.filter(l=>l.ok).length,through=()=>G.won?N:G.log.length-1; // questions survived
function over(){const s=through();count('out',G.log.length);if(s>store.best){store.best=s;save()}Snd.stop();show('over');me.pose='shrug';host.pose='wave';paintOver();setTimeout(()=>view=='over'&&(me.pose='wave'),2600);$('over').scrollTop=0}
function paintOver(){const r=okN();$('outT').textContent=t('out',{i:G.log.length});$('outS').textContent=t('bank',{k:r,c:num(G.coins)});$('petal').innerHTML=flower(G.log);$('bars').innerHTML=PRIZE.map((_,i)=>{const l=G.log[i];return`<i class="${!l?'na':l.ok?'':'no'}" style="height:${l?Math.max(5,Math.min(100,l.t/LIMIT*100)):4}%" title="${i+1}: ${l?l.t.toFixed(1)+' s':''}"></i>`}).join('');
 const b=G.log.filter(l=>l.ok).sort((a,b)=>a.t-b.t).slice(0,3).map(l=>U.fields[Math.floor(l.q/3)]);$('sharp').textContent=b.length?`${t('sharp')}: ${b.join(L=='zh'||L=='tw'||L=='ja'?'、':', ')}`:''}
function jackpot(){G.won=1;count('finish');const from=G.coins;G.coins=1e6;store.best=N;store.won++;save();Snd.stop();Snd.fx('roll');$('dim').classList.add('on');me.pose='think';
 setTimeout(()=>{const j=jackpotArt();if(N!=20)j.back=j.back.replace('>20</text>',`>${N}</text>`);view='none';for(const i of['quiz'])$(i).hidden=true;$('prog').hidden=$('quit').hidden=$('purse').hidden=true;document.body.style.background='#1f3be0';
  stage.innerHTML=`<g id="bk">${j.back}</g><g id="stars"></g><g id="fr">${j.front}</g><g id="ppl"></g><g id="chq" transform="translate(800,905) rotate(-4)">${cheque('0')}</g><g id="doo"></g>`;
  const crown=OPT.head.indexOf('crown');me=new Rig({...store.cfg,head:crown,hand:0},{x:800,y:800,s:1.12,pose:'cheer'});$('stars').append(me.g);const h=$('ppl');npc=[];
  const crowd=[[430,1010,.95,V[V0].host,'cheer'],[545,1045,.95,V.street.host,'dance'],[330,1050,.95,V.moon.host,'dance'],[1090,1030,.95,V.cinema.host,'cheer'],[1210,1050,.95,V.talkshow.host,'dance'],[1330,1030,.95,V.bar.npc[1][4],'cheer']];if(G.vs)crowd[1][3]=G.vs.cfg;
  crowd.forEach(([x,y,s,c,p],i)=>{const r=new Rig({...c,hand:0},{x,y,s,pose:p,flip:x>800,t0:i*.37});r.who=document.createElementNS(NS,'g');r.who.setAttribute('class','who');r.who.append(r.g);h.append(r.who);npc.push(r)});host=null;show('win');goal.ms=1;$('winN').textContent=t('jsub',{n:who()});
  $('dim').classList.remove('on');Snd.fx('jack');rain=7;burst(120);setTimeout(()=>Snd.play(OPT.music[store.cfg.music]),2200);
  const t0=performance.now(),ch=qa('[data-chq]',stage)[0];(function up(){const p=calm?1:Math.min(1,(performance.now()-t0)/2600),n=Math.round(1e6*(1-(1-p)**4)/100)*100;$('sum').textContent=num(n);ch.textContent=n.toLocaleString('en');if(p<1){if(Math.random()<.3)Snd.fx('coin');requestAnimationFrame(up)}})();
  setTimeout(()=>G?.won&&view=='win'&&(me.pose='dance'),5200)},1900)}

/* ---- challenge links: seed, score, look, venue and nickname, nothing else ---- */
const hex=s=>[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join(''),unhex=h=>{try{return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16)))}catch{return''}};
const code=()=>`go-${G.seed.toString(36)}-${through()}-${store.venue}${KEYS.map(k=>store.cfg[k].toString(36)).join('')}${store.name?'-'+hex(store.name):''}`;
const link=()=>G?LINK+'#'+code():LINK;
function readDare(){const m=/^#go-([0-9a-z]{1,7})-(\d{1,2})-(\d)([0-9a-z]{11})(?:-([0-9a-f]{2,96}))?$/.exec(location.hash);if(!m)return;const cfg={};KEYS.forEach((k,i)=>cfg[k]=Math.min(parseInt(m[4][i],36),listOf(k).length-1));dare={seed:parseInt(m[1],36),score:Math.min(N,+m[2]),venue:Math.min(7,+m[3]),cfg,name:unhex(m[5]||'').slice(0,12)};store.venue=dare.venue}
addEventListener('hashchange',()=>{if(view=='home'){dare=null;readDare();goHome();drawDare()}});

/* ---- remix studio ---- */
const FM={story:[1080,1920],post:[1080,1440],square:[1080,1080],sticker:[1024,1024]},LAY=['result','question','blank'],POS=['cheer','dance','wave','think','shrug','point','sit'];
let R0={fmt:'post',lay:'result',pose:'cheer',venue:0,qr:true,text:null,q:null},blob=null,film=null,job=0,dl=null;
window.claude?.use?.('downloads').then(d=>{dl=d}).catch(()=>{});
qa('.studioB').forEach(b=>b.onclick=()=>{R0={fmt:'post',lay:'result',pose:G.won?'cheer':okN()>9?'dance':'shrug',venue:G.won?8:store.venue,qr:true,text:null,q:null};count('studio');openStudio()});
$('closeS').onclick=()=>{$('studio').hidden=true;$('vid').pause()};
const bubDef=()=>R0.lay=='blank'?t('right2'):G.won?t('jackpot')+'!':t('chIn',{n:who(),s:through()}).replace(/^.*?[.。।]\s*/,'')||t('challenge');
function openStudio(){$('studio').hidden=false;$('note').hidden=true;const l=G.log[G.log.length-1],row=Q[l.q];R0.q??=[row[0],...orderOf(l.q).map(i=>row[i+1])];
 $('lay').innerHTML=LAY.map(k=>`<button data-k="${k}" aria-pressed="${k==R0.lay}">${esc(t('l_'+k))}</button>`).join('');$('fmt').innerHTML=Object.keys(FM).map(k=>`<button data-k="${k}" aria-pressed="${k==R0.fmt}">${esc(t('f_'+k))}</button>`).join('');
 $('poses').innerHTML=POS.map(k=>`<button data-k="${k}" aria-pressed="${k==R0.pose}" aria-label="${k}" style="padding:2px;flex:0 0 58px">${(()=>{const r=new Rig(store.cfg,{halo:false,pose:k});r.step(.45,1);return`<svg viewBox="-110 -345 220 365" width="46" height="66" style="background:#f3eee2;border-radius:9px;vertical-align:middle">${r.g.outerHTML}</svg>`})()}</button>`).join('');
 $('pal').innerHTML=[...VK,...(store.won?['win']:[])].map((k,i)=>`<button data-i="${i}" aria-label="${esc(U.venues[i]||t('jackpot'))}" aria-pressed="${i==R0.venue}">${i<8?`<img src="${thumb(k)}" alt="">`:`<svg viewBox="0 0 40 34" width="38"><path d="M4 30L2 8l10 8 8-14 8 14 10-8-2 22z" fill="#f4b52a" stroke="#16120f" stroke-width="4"/></svg>`}</button>`).join('');
 const isQ=R0.lay=='question';$('bubL').textContent=isQ?t('write'):t('bubble');$('bub').value=isQ?R0.q[0]:R0.text??bubDef();$('qa').innerHTML=isQ?[1,2,3,4].map(i=>`<input class="in" id="qa${i}" maxlength="40" value="${esc(R0.q[i])}" aria-label="${esc(t('opt',{i}))}">`).join(''):'';
 $('qr').setAttribute('aria-pressed',R0.qr);drawApps();render()}
const seg=(id,k)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;R0[k]=k=='venue'?+b.dataset.i:b.dataset.k;openStudio()};seg('lay','lay');seg('fmt','fmt');seg('poses','pose');seg('pal','venue');
$('qr').onclick=()=>{R0.qr=!R0.qr;openStudio()};let deb;const later=()=>{clearTimeout(deb);deb=setTimeout(render,250)};
$('bub').oninput=e=>{if(R0.lay=='question')R0.q[0]=e.target.value;else R0.text=e.target.value;later()};$('qa').oninput=e=>{R0.q[+e.target.id.slice(2)]=e.target.value;later()};
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=uri(s)});
const disp=()=>getComputedStyle(document.documentElement).getPropertyValue('--disp');
function lines(c,s,w){const out=[];for(const para of s.split('\n')){const words=/[\u3040-\u30ff\u4e00-\u9fff]/.test(para)?[...para]:para.split(/(?<=\s)/);let l='';for(const x of words){if(c.measureText(l+x).width>w&&l){if(/^[，。？！、：；」』）…,.?!]$/.test(x)){l+=x;continue}out.push(l.trim());l=x}else l+=x}out.push(l.trim())}return out}
function fit(c,s,w,maxL,size,min,wt,fam){let f=size,ls;do{c.font=`${wt} ${f}px ${fam}`;ls=lines(c,s,w);f-=3}while((ls.length>maxL||ls.some(l=>c.measureText(l).width>w+2))&&f>min);return{ls,f:f+3}}
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const plate=(c,x,y,w,h,r,fill='#fffdf7',b=9,halo=13)=>{rr(c,x-halo,y-halo,w+halo*2,h+halo*2,r+halo);c.fillStyle='#fff';c.fill();rr(c,x,y,w,h,r);c.fillStyle=fill;c.fill();c.lineWidth=b;c.strokeStyle=INK;c.stroke()};
const fig=(pose,tm,W,H,x,y,s,win)=>{const r=new Rig(win?{...store.cfg,head:OPT.head.indexOf('crown')}:store.cfg,{pose,x,y,s,helmet:R0.venue==6+1&&R0.fmt!='sticker'});r.blink=1;r.step(tm,1);return`<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><style>${HALO}</style>${r.g.outerHTML}</svg>`};
// where things go for each format
function plan(){const[W,H]=FM[R0.fmt],st=R0.fmt=='sticker',q=R0.lay=='question',foot=st?0:R0.fmt=='square'?190:250;const fy=st?H-62:H-foot-(q?(R0.fmt=='square'?250:330):70),room=fy-(st?220:R0.lay=='result'?(R0.fmt=='square'?220:R0.fmt=='post'?480:640):(R0.fmt=='square'?250:q?440:400));const tall=[1,2,3,5,8].includes(store.cfg.hair),hat=store.cfg.head>1,low=['sit','think'].includes(R0.pose)?30:0,ht=Math.max(334-low+(G.won?22:hat?20:tall?12:0)+(R0.pose=='cheer'?34:0),OPT.hand[store.cfg.hand]=='balloon'?({cheer:520,dance:440}[R0.pose]||350):0),s=Math.min(R0.fmt=='story'?2.6:2.2,room/ht);return{ht,W,H,st,q,foot,fx:W*(st?.5:R0.lay=='result'&&R0.fmt=='square'?.7:.5),fy,s}}
async function backdrop(P){if(P.st)return null;const k=P.s,win=R0.venue==8,vx=(win?800:700)-P.fx/k,vy=(win?640:770)-P.fy/k;const art=R0.venue==8?jackpotArt().back.replace(/<g class="drum">[\s\S]*?>20<\/text><\/g>/,''):V[VK[R0.venue]].draw();return img(`<svg xmlns="${NS}" viewBox="${vx} ${vy} ${P.W/k} ${P.H/k}" width="${P.W}" height="${P.H}">${art}</svg>`)}
async function overlay(c,P){const{W,H}=P,D=disp(),B="Rubik,'Noto Sans','Noto Sans CJK SC',system-ui,sans-serif";c.direction=L=='ar'?'rtl':'ltr';c.textBaseline='middle';c.lineJoin='round';const top=P.fy-P.ht*P.s+8;
 const big=(s,x,y,f,col='#fffdf7',al='center')=>{c.font=`400 ${f}px 'Dela Gothic One',${D}`;c.textAlign=al;c.lineWidth=f*.3;c.strokeStyle='#fff';c.strokeText(s,x,y);c.lineWidth=f*.17;c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
 const bubble=(s,cx,by,mw,f,ml,wt=700)=>{const{ls,f:z}=fit(c,s,mw,ml,f,22,wt,B);const w=Math.max(...ls.map(l=>c.measureText(l).width))+76,h=ls.length*z*1.24+50,x=Math.max(34,Math.min(W-34-w,cx-w/2)),y=Math.max(34,by-h);plate(c,x,y,w,h,40);c.beginPath();const tx=Math.max(x+60,Math.min(x+w-60,P.fx));c.moveTo(tx-26,y+h-5);c.lineTo(tx+4,y+h+38);c.lineTo(tx+28,y+h-5);c.fillStyle='#fffdf7';c.fill();c.lineWidth=9;c.strokeStyle=INK;c.beginPath();c.moveTo(tx-26,y+h);c.lineTo(tx+4,y+h+38);c.lineTo(tx+28,y+h);c.stroke();c.fillStyle=INK;c.textAlign='center';c.font=`${wt} ${z}px ${B}`;ls.forEach((l,i)=>c.fillText(l,x+w/2,y+25+z*.62+i*z*1.24))};
 const txt=R0.text??bubDef();
 if(P.st){if(txt.trim())bubble(txt,W/2,top-36,W-190,52,2);return}
 if(R0.lay=='result'){const sq=R0.fmt=='square',col=G.won?'#f4b52a':'#fffdf7',score=(cx,y,f)=>{const a=String(through()),b='/ '+N,F=z=>`400 ${z}px 'Dela Gothic One',${D}`;c.font=F(f);const wa=c.measureText(a).width;c.font=F(f*.46);const wb=c.measureText(b).width,g=f*.2,x=cx-(wa+g+wb)/2;big(b,x+wa+g,y+f*.2,f*.46,'#fffdf7','left');big(a,x,y,f,col,'left')};c.direction='ltr';if(sq){score(300,180,through()>9?160:210);const f=await img(flower(G.log,440));c.drawImage(f,70,330,470,470)}else{const y=R0.fmt=='story'?320:162;score(W/2,y,R0.fmt=='story'?290:250);}
  c.direction=L=='ar'?'rtl':'ltr';if(txt.trim())bubble(txt,sq?W*.7:W/2,top-44,sq?480:860,sq?38:50,sq?3:2)}
 else if(P.q){bubble(R0.q[0]||'…',W/2,top-44,W-170,R0.fmt=='square'?46:60,R0.fmt=='square'?3:4);const oh=R0.fmt=='square'?84:108,y0=H-P.foot-oh*2-62;R0.q.slice(1).forEach((o,i)=>{const x=48+(i%2)*((W-96)/2+8),w=(W-96)/2-8,y=y0+Math.floor(i/2)*(oh+24);plate(c,x,y,w,oh,28,'#fffdf7',7,8);const{ls,f}=fit(c,o||' ',w-46,2,42,20,700,B);c.fillStyle=INK;c.textAlign='center';ls.forEach((l,j)=>c.fillText(l,x+w/2,y+oh/2+(j-(ls.length-1)/2)*f*1.12))})}
 else if(txt.trim())bubble(txt,W/2,top-44,W-190,72,4);
 // foot: name, venue, code
 const fh=P.foot-56,y=H-P.foot+18;plate(c,38,y,W-76,fh,38);c.direction='ltr';let x=68;if(!(R0.lay=='result'&&R0.fmt=='square')&&R0.lay!='blank'&&R0.lay!='question'){const f=await img(flower(G.log,fh*2));c.drawImage(f,x-14,y+8,fh-16,fh-16);x+=fh-8}
 let right=W-68;if(R0.qr&&typeof qrcode!='undefined'){const Z=qrcode(0,'L');Z.addData(link());Z.make();const n=Z.getModuleCount(),z=fh-36,u=z/n;right-=z+20;c.fillStyle=INK;for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(Z.isDark(a,b))c.fillRect(W-62-z+b*u,y+18+a*u,u+.5,u+.5)}
 c.textAlign='left';c.fillStyle=INK;c.font=`400 ${fh*.29}px 'Dela Gothic One',${D}`;c.fillText('Smart Casual',x,y+fh*.33,right-x);const vn=R0.venue==8?t('jackpot'):U.venues[R0.venue],sub=P.q?t('yourq'):`${who()} · ${vn}`,z=fit(c,sub,right-x,2,fh*.2,16,500,B);z.ls.forEach((l,i)=>c.fillText(l,x,y+fh*(z.ls.length>1?.6:.68)+i*z.f*1.15))}
async function compose(tm=.45){const P=plan(),cv=document.createElement('canvas');cv.width=P.W;cv.height=P.H;const c=cv.getContext('2d');await document.fonts.load(`400 80px 'Dela Gothic One'`).catch(()=>{});if(FONT[L])await document.fonts.load(`400 60px '${FONT[L][0]}'`,t('jackpot')).catch(()=>{});const bg=await backdrop(P);if(bg)c.drawImage(bg,0,0,P.W,P.H);c.drawImage(await img(fig(R0.pose,tm,P.W,P.H,P.fx,P.fy,P.s,G.won)),0,0,P.W,P.H);await overlay(c,P);return cv}
const PT={cheer:.27,dance:.35,wave:.3,think:.4,shrug:.5,point:.3,sit:.4};
async function render(){const j=++job;film=null;$('vid').hidden=true;$('vid').pause();$('card').hidden=false;try{const cv=await compose(PT[R0.pose]);if(j!=job)return;cv.toBlob(b=>{if(j!=job)return;blob=b;URL.revokeObjectURL($('card').src);$('card').src=URL.createObjectURL(b);$('card').alt='Smart Casual '+t('l_'+R0.lay)},'image/png')}catch(e){console.error(e)}}
const note=s=>{$('note').hidden=false;$('note').textContent=s;$('note').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('save').onclick=async()=>{const f=film||blob;if(!f)return;count('share',film?'Save clip':'Save picture');if(!dl&&CFG){const x=document.createElement('a');x.href=URL.createObjectURL(f);x.download=`smart-casual-${R0.fmt}.${film?(film.type.includes('mp4')?'mp4':'webm'):'png'}`;x.click();return note(t('saved'))}if(!dl)return note(t('hold'));try{await dl.save({filename:`smart-casual-${R0.fmt}.${film?(film.type.includes('mp4')?'mp4':'webm'):'png'}`,data:f});note(t('saved'))}catch(e){if(e.code!='declined')note(t('hold'))}};
$('clip').onclick=async()=>{const b=$('clip');if(b.disabled||!window.MediaRecorder)return;b.disabled=true;const j=++job;try{
 const P=plan(),k=720/P.W,cv=document.createElement('canvas');cv.width=720;cv.height=Math.round(P.H*k/2)*2;const c=cv.getContext('2d'),bg=await backdrop(P),ov=document.createElement('canvas');ov.width=P.W;ov.height=P.H;await overlay(ov.getContext('2d'),P);const N=40,fr=[];
 for(let i=0;i<N;i++){fr.push(await img(fig(R0.pose,i/24,P.W,P.H,P.fx,P.fy,P.s,G.won)));b.textContent=`${t('clipping')} ${Math.round(i/N*60)}%`}
 const paint=i=>{const n=i%(2*N-2),f=n<N?n:2*N-2-n;if(bg)c.drawImage(bg,0,0,cv.width,cv.height);else{c.fillStyle='#f4b52a';c.fillRect(0,0,cv.width,cv.height)}c.drawImage(fr[f],0,0,cv.width,cv.height);const y=Math.sin(i/7)*3;c.drawImage(ov,0,0,cv.width,cv.height);c.fillStyle='#fff';for(let s=0;s<14;s++){const a=(s*97+i*5)%cv.height;c.fillStyle=PC[s%5];c.fillRect((s*137)%cv.width,a,10,7)}};
 paint(0);const st=cv.captureStream(24);if(!store.mute&&Snd.stream){Snd.unlock();Snd.play(OPT.music[store.cfg.music]);Snd.stream.getAudioTracks().forEach(a=>st.addTrack(a))}
 const mt=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42E01E,opus','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m)),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:5e6}),parts=[];rec.ondataavailable=e=>e.data.size&&parts.push(e.data);const end=new Promise(r=>rec.onstop=r);rec.start();
 const t0=performance.now();await new Promise(r=>{const iv=setInterval(()=>{const s=(performance.now()-t0)/1000;paint(Math.floor(s*24));b.textContent=`${t('clipping')} ${Math.min(99,60+Math.round(s/6*40))}%`;if(s>=6){clearInterval(iv);r()}},1000/24)});rec.stop();await end;st.getVideoTracks().forEach(x=>x.stop());if(j==job){film=new Blob(parts,{type:mt.split(';')[0]});$('card').hidden=true;$('vid').hidden=false;$('vid').src=URL.createObjectURL(film);$('vid').play().catch(()=>{})}
 }catch(e){console.error(e)}finally{Snd.stop();b.disabled=false;b.textContent=t('clip')}};
const caption=app=>{const s=G.won?t('capWin'):t('capLose',{s:through()});return s+(app=='RED'||app=='Douyin'?(L=='zh'||L=='tw'?' #vibegame #知识挑战 #答题':' #vibegame #trivia'):'')};
const e1=encodeURIComponent,WEB={Facebook:(c,u)=>`https://www.facebook.com/sharer/sharer.php?u=${u}`,X:(c,u)=>`https://twitter.com/intent/tweet?text=${c}&url=${u}`,Threads:(c,u)=>`https://www.threads.net/intent/post?text=${c}%20${u}`,WhatsApp:(c,u)=>`https://wa.me/?text=${c}%20${u}`,LINE:(c,u)=>`https://social-plugins.line.me/lineit/share?url=${u}&text=${c}`,Telegram:(c,u)=>`https://t.me/share/url?url=${u}&text=${c}`,Weibo:(c,u)=>`https://service.weibo.com/share/share.php?url=${u}&title=${c}`,Reddit:(c,u)=>`https://www.reddit.com/submit?url=${u}&title=${c}`},APP=['WeChat','RED','Instagram','TikTok','Douyin','KakaoTalk'];
function drawApps(){const cn=L=='zh',first=cn?['WeChat','RED','Weibo','Douyin']:L=='ko'?['KakaoTalk','Instagram','X','Threads']:L=='ja'||L=='tw'?['LINE','Instagram','X','Threads','Facebook']:['WhatsApp','Instagram','X','Facebook','Threads'],all=[...first,...[...Object.keys(WEB),...APP].filter(a=>!first.includes(a))],nm={WeChat:{zh:'微信',tw:'微信'},RED:{zh:'小红书',tw:'小紅書'},Weibo:{zh:'微博',tw:'微博'},Douyin:{zh:'抖音',tw:'抖音'}};
 $('apps').innerHTML=all.map(a=>{const n=nm[a]?.[L]||a;return WEB[a]?`<a target="_blank" rel="noopener" href="${esc(WEB[a](e1(caption(a)),e1(link())))}">${n}</a>`:`<button data-a="${a}" data-n="${n}">${n}</button>`}).join('')}
async function clip(s){try{await navigator.clipboard.writeText(s);return 1}catch{const x=document.createElement('textarea');x.value=s;document.body.append(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch{}x.remove();return ok}}
$('apps').onclick=async e=>{const a=e.target.closest('a,button');if(a)count('share',a.dataset.a||a.textContent);const b=e.target.closest('button');if(!b)return;await clip(caption(b.dataset.a)+' '+link());note(t('noshare',{}).replace(/\{app\}/g,b.dataset.n))};
$('copy').onclick=async()=>{count('share','Copy link');const ok=await clip(caption()+' '+link());if(ok){$('copy').textContent=t('copied');setTimeout(()=>$('copy').textContent=t('copy'),1600)}else note(caption()+' '+link())};

/* ---- boot, and picking a run back up after a page update ---- */
async function boot(s){readDare();const nl=navigator.languages||[navigator.language],g=l=>/^zh\b.*(tw|hk|hant|mo)/i.test(l)?'tw':l.slice(0,2);await setLang(store.lang||nl.map(g).find(l=>UI[l])||'en',true);muteUI();setScene(store.venue);show('home');goal.ms=1;requestAnimationFrame(loop);count(dare?'arrive':'open');
 if(s?.G){G=s.G;dare=G.vs;if(G.done!=null&&(G.i==N-1||!G.hearts)){setScene(store.venue);if(G.hearts&&G.i==N-1){show('quiz');jackpot()}else over();return}if(G.done!=null){G.i++;G.done=null}else if(G.log.length>G.i)G.log.length=G.i;setScene(store.venue);show('quiz');ask()}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({G:G&&!G.won?G:null}));if(hot?.ready)hot.ready(boot);else boot(hot?.data??{});
}
