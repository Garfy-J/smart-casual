// Smart Casual art: avatar rig, wardrobe, venues, animated question pictures.
const INK='#16120f',PAPER='#fffdf7';
const COLORS={
 skin:[PAPER,'#ffe0c7','#f0bd94','#cf8f62','#97603c','#5c3823'],
 cloth:[PAPER,INK,'#1f3be0','#f4b52a','#e5382c','#1c7a57','#f39ab4','#7b5cd6','#8fc9e8','#b98a5e'],
 hair:[INK,PAPER,'#5a3420','#b5622a','#f4b52a','#e5382c','#f39ab4','#1f3be0','#1c7a57','#a9a29a']};
const OPT={hair:['bob','long','bun','curls','buzz','quiff','pony','braids','mohawk','hijab','waves','bald'],
 top:['tee','stripe','hoodie','jacket','turtle','overall','suit','dress','puffer'],
 bot:['wide','slim','shorts','skirt'],
 head:['none','phones','cap','beanie','beret','bucket','crown'],
 face:['none','round','shades','hearts','visor'],
 hand:['none','coffee','phone','book','camera','boombox','balloon','cat'],
 music:['lofi','disco','jazz','synth','bossa','chip']};
const KEYS=['skin','hair','hairC','top','topC','bot','botC','head','face','hand','music'];
const listOf=k=>k=='skin'?COLORS.skin:k=='hairC'?COLORS.hair:k=='topC'||k=='botC'?COLORS.cloth:OPT[k];
const mk=(...a)=>Object.fromEntries(KEYS.map((k,i)=>[k,a[i]||0])); // every slot is an index
const S='stroke="'+INK+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"';
const p=(d,f='none',x='')=>`<path d="${d}" fill="${f}" ${S} ${x}/>`;
const ln=(d,c=INK,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const lineOn=c=>c==INK||c=='#5a3420'||c=='#5c3823'?PAPER:INK;
function scallop(cx,cy,rx,ry,a0,a1,n){let d='';for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180,x=(cx+rx*Math.cos(a)).toFixed(1),y=(cy+ry*Math.sin(a)).toFixed(1);d+=i?`A13 13 0 0 1 ${x} ${y}`:`M${x} ${y}`}return d}

function hairArt(k,c){const L=lineOn(c),cap='M-33,2 Q-29,-22 0,-25 Q29,-22 33,2 Q40,-46 0,-45 Q-40,-46 -33,2Z';
 const f={
 bob:[p('M-36,-4 Q-44,-48 0,-48 Q44,-48 37,-4 L43,30 Q28,42 18,32 L-18,32 Q-28,42 -43,30Z',c),p('M-33,4 Q-32,-12 -20,-18 Q4,-12 12,-26 Q18,-8 33,4 Q41,-46 0,-45 Q-41,-46 -33,4Z',c)+ln('M12,-26 Q8,-36 0,-40',L,2.5)],
 long:[p('M-35,0 Q-46,-50 0,-50 Q46,-50 36,0 Q48,50 42,92 Q20,102 0,92 Q-24,102 -42,92 Q-48,50 -35,0Z',c),p('M0,-31 Q-8,-6 -33,10 Q-44,-46 0,-47 Q44,-46 33,10 Q8,-6 0,-31Z',c)+ln('M0,-31 L0,-45',L,2.5)],
 bun:[`<circle cx="6" cy="-58" r="18" fill="${c}" ${S}/>`,p(cap,c)+ln('M-6,-62 Q4,-70 14,-60M-30,2 Q-34,14 -28,22',L==PAPER?INK:L,2.5)+ln('M-4,-60 Q6,-70 15,-60',L,2.5)],
 curls:[p(scallop(0,-10,45,42,155,385,11)+'Z',c),p('M-32,2 '+scallop(0,-6,30,18,190,350,6).replace('M','L')+' L33,2 Q42,-46 0,-46 Q-42,-46 -32,2Z',c)+ln('M-34,-32 q8,-9 14,0M10,-44 q9,-6 14,3M24,-22 q9,-6 13,3',L,2.5)],
 buzz:['',p('M-32,0 Q-30,-18 -20,-22 Q0,-27 20,-22 Q30,-18 32,0 Q37,-40 0,-40 Q-37,-40 -32,0Z',c)],
 quiff:['',p('M-32,4 L-30,-16 Q-42,-28 -27,-38 Q-22,-58 6,-54 Q38,-60 40,-34 Q38,-24 31,-16 L33,4 Q28,-10 22,-17 Q0,-8 -22,-17 Q-29,-10 -32,4Z',c)+ln('M-12,-28 Q-4,-46 18,-44',L,2.5)],
 pony:[p('M20,-36 Q68,-52 66,2 Q64,38 46,46 Q54,12 32,-6Z',c)+ln('M40,-30 Q56,-22 55,8',L,2.5),p('M-33,4 Q-32,-10 -22,-18 Q0,-8 22,-18 Q30,-8 33,4 Q41,-46 0,-45 Q-41,-46 -33,4Z',c)],
 braids:[[-1,1].map(s=>[0,1,2,3].map(i=>`<ellipse cx="${s*(36+i*2)}" cy="${20+i*21}" rx="${12-i}" ry="13" fill="${c}" ${S}/>`).join('')+`<path d="M${s*42-6},96 l12,0 l3,14 l-18,0Z" fill="#e5382c" ${S}/>`).join(''),p('M0,-31 Q-8,-6 -33,10 Q-44,-46 0,-47 Q44,-46 33,10 Q8,-6 0,-31Z',c)+ln('M0,-31 L0,-45',L,2.5)],
 mohawk:['',p('M-14,-28 L-26,-56 L-10,-50 L-4,-74 L8,-52 L24,-62 L16,-28 Q0,-36 -14,-28Z',c)+ln('M-27,-14 l0,-6M-22,-24 l1,-5M27,-14 l0,-6M22,-24 l-1,-5',INK,2.5)],
 hijab:['',`<path fill-rule="evenodd" d="M-40,0 Q-44,-50 0,-50 Q44,-50 40,0 Q44,30 56,50 Q30,74 0,70 Q-30,74 -56,50 Q-44,30 -40,0ZM-25,-2 Q-26,28 0,32 Q26,28 25,-2 Q22,-26 0,-27 Q-22,-26 -25,-2Z" fill="${c}" ${S}/>`+ln('M-38,34 Q0,60 34,30M10,52 Q30,54 42,44',L,2.5)],
 waves:[p('M-34,-6 Q-46,-50 0,-50 Q46,-50 35,-6 Q50,8 42,24 Q56,40 40,54 Q24,64 18,46 L-18,46 Q-24,64 -40,54 Q-56,40 -42,24 Q-50,8 -34,-6Z',c),p('M-10,-32 Q0,-10 33,8 Q44,-46 0,-47 Q-44,-46 -33,8 Q-18,-8 -10,-32Z',c)+ln('M-10,-32 Q-8,-40 0,-44',L,2.5)],
 bald:['','']};return f[k]}

function headArt(k){return{none:'',
 phones:p('M-38,0 Q-42,-56 0,-56 Q42,-56 38,0','none').replace('stroke-width="4.5"','stroke-width="11"')+ln('M-38,0 Q-42,-56 0,-56 Q42,-56 38,0','#f4b52a',4)+[-1,1].map(s=>`<rect x="${s*38-9}" y="-12" width="18" height="30" rx="8" fill="#e5382c" ${S}/>`).join(''),
 cap:p('M-35,-14 Q-36,-54 0,-55 Q36,-54 36,-14Z','#1f3be0')+p('M4,-16 Q40,-24 68,-10 Q66,-2 56,-4 Q34,-8 6,-6Z','#1f3be0')+ln('M0,-54 Q6,-34 2,-16',PAPER,2.5),
 beanie:`<circle cx="0" cy="-62" r="10" fill="${PAPER}" ${S}/>`+p('M-36,-16 Q-38,-58 0,-59 Q38,-58 36,-16Z','#e5382c')+p('M-39,-24 Q0,-34 39,-24 L38,-8 Q0,-18 -38,-8Z',PAPER)+ln('M-20,-26 l0,13M0,-29 l0,13M20,-26 l0,13',INK,2.5),
 beret:p('M-34,-22 Q-58,-34 -36,-52 Q0,-72 40,-46 Q50,-28 32,-20 Q0,-32 -34,-22Z','#e5382c')+ln('M4,-61 l3,-10',INK,5),
 bucket:p('M-28,-24 L-24,-56 Q0,-64 24,-56 L28,-24Z','#f4b52a')+p('M-28,-28 Q0,-36 28,-28 Q46,-14 50,-4 Q0,-20 -50,-4 Q-46,-14 -28,-28Z','#f4b52a'),
 crown:p('M-32,-28 L-38,-66 L-18,-48 L0,-76 L18,-48 L38,-66 L32,-28 Q0,-38 -32,-28Z','#f4b52a')+`<circle cx="0" cy="-46" r="5" fill="#e5382c" ${S}/>`}[k]}
function faceArt(k){return{none:'',
 round:ln('M-23,2 a11,11 0 1 1 22,0 a11,11 0 1 1 -22,0M1,2 a11,11 0 1 1 22,0 a11,11 0 1 1 -22,0M-1,0 L1,0',INK,3),
 shades:p('M-26,-7 L26,-7 Q26,12 13,12 Q3,12 1,-1 L-1,-1 Q-3,12 -13,12 Q-26,12 -26,-7Z',INK)+ln('M-20,-2 l6,8M6,-2 l6,8',PAPER,2.5),
 hearts:[-12,12].map(x=>p(`M${x},14 Q${x-15},2 ${x-10},-6 Q${x-4},-11 ${x},-3 Q${x+4},-11 ${x+10},-6 Q${x+15},2 ${x},14Z`,'#e5382c')).join('')+ln('M-3,-1 L3,-1',INK,3),
 visor:p('M-34,-12 Q0,-20 34,-12 L33,12 Q14,16 7,8 Q0,4 -7,8 Q-14,16 -33,12Z','#8fc9e8')+ln('M-24,-8 L-12,8M-14,-10 L-4,3',PAPER,4)}[k]}
function handArt(k){return{none:'',
 coffee:p('M-10,-22 L10,-22 L7,12 L-7,12Z',PAPER)+p('M-13,-28 L13,-28 L11,-21 L-11,-21Z',INK)+p('M-10,-12 L10,-12 L8,2 L-8,2Z','#b98a5e')+ln('M-4,-36 q-5,-6 0,-12 q5,-6 0,-12M6,-38 q-4,-5 0,-10',PAPER,3,'class="steam"'),
 phone:`<rect x="-10" y="-30" width="22" height="38" rx="5" fill="${INK}" ${S}/><rect x="-6" y="-25" width="14" height="26" rx="2" fill="#8fc9e8"/>`,
 book:p('M0,-6 Q-16,-18 -34,-10 L-34,-38 Q-16,-46 0,-34 Q16,-46 34,-38 L34,-10 Q16,-18 0,-6Z','#f4b52a')+ln('M0,-34 L0,-6M-26,-32 q8,-3 16,1M-26,-23 q8,-3 16,1M10,-31 q8,-4 16,-1',INK,2.5),
 camera:p('M-20,-20 L-9,-20 L-5,-28 L9,-28 L13,-20 L24,-20 L24,8 L-20,8Z','#8fc9e8')+`<circle cx="2" cy="-6" r="10" fill="${PAPER}" ${S}/><circle cx="2" cy="-6" r="4" fill="${INK}"/>`,
 boombox:p('M-22,10 L-22,0 Q-22,-6 -14,-6 L26,-6 Q34,-6 34,0 L34,10','none')+`<rect x="-34" y="10" width="80" height="44" rx="6" fill="#e5382c" ${S}/><circle cx="-14" cy="33" r="13" fill="${PAPER}" ${S}/><circle cx="26" cy="33" r="13" fill="${PAPER}" ${S}/><circle cx="-14" cy="33" r="4" fill="${INK}"/><circle cx="26" cy="33" r="4" fill="${INK}"/>`+ln('M2,20 L10,20',PAPER,4),
 balloon:ln('M0,0 Q16,-50 2,-100',INK,3)+`<g class="float">`+p('M2,-100 Q-34,-128 -26,-160 Q-16,-186 4,-186 Q32,-184 34,-156 Q34,-126 2,-100Z','#e5382c')+ln('M18,-172 Q26,-164 25,-152',PAPER,4)+'</g>',cat:''}[k]}
const catArt=p('M-14,0 Q-20,-24 -10,-30 L-14,-46 L-4,-40 Q4,-42 10,-40 L20,-46 L17,-30 Q24,-20 20,0Z','#f4b52a')+`<circle cx="-2" cy="-28" r="2.6" fill="${INK}"/><circle cx="10" cy="-28" r="2.6" fill="${INK}"/>`+ln('M2,-22 q2,3 4,0M-14,0 Q-34,4 -30,24',INK,3);

const SLEEVE={tee:[25,1],stripe:[24],hoodie:[31],jacket:[34],turtle:[24],overall:[24],suit:[27],dress:[25,1],puffer:[39]};
function topArt(k,c){const L=lineOn(c),body='M-35,-101 Q-45,-55 -37,6 L37,6 Q45,-55 35,-101 Q0,-114 -35,-101Z',big='M-40,-101 Q-54,-50 -48,22 L48,22 Q54,-50 40,-101 Q0,-116 -40,-101Z';
 return{tee:p(body,c)+ln('M-13,-107 Q0,-94 13,-107',L,3),
 stripe:p(body,c)+[-82,-64,-46,-28,-10].map(y=>ln(`M${-40+(y<-70?2:0)},${y} Q0,${y+7} ${40-(y<-70?2:0)},${y}`,L,5)).join(''),
 hoodie:p('M-30,-98 Q-36,-124 0,-124 Q36,-124 30,-98Z',c)+p('M-39,-101 Q-50,-50 -42,12 L42,12 Q50,-50 39,-101 Q0,-90 -39,-101Z',c)+ln('M-24,-6 L-15,-32 L15,-32 L24,-6M-8,-94 l-1,22M8,-94 l1,18M-42,2 L42,2',L,3),
 jacket:p(big,c)+p('M-15,-108 L-9,20 L9,20 L15,-108Z',c==INK?PAPER:INK)+p('M-15,-110 L-32,-92 L-10,-66 L-9,-104ZM15,-110 L32,-92 L10,-66 L9,-104Z',c)+ln('M-38,-18 l20,0M18,-18 l20,0',L,3)+[-46,-22,2].map(y=>`<circle cx="18" cy="${y}" r="3" fill="${L}"/>`).join(''),
 turtle:p('M-15,-104 L-13,-122 Q0,-127 13,-122 L15,-104Z',c)+p(body,c)+ln('M-8,-122 l0,14M0,-124 l0,16M8,-122 l0,14',L,2.5),
 overall:p(body,c==PAPER?'#f4b52a':PAPER)+p('M-38,6 L-39,-46 L-24,-48 L-24,-76 L24,-76 L24,-48 L39,-46 L38,6Z',c)+ln('M-24,-74 L-28,-104M24,-74 L28,-104',INK,7)+ln('M-12,-62 L12,-62 L12,-46 L-12,-46Z',L,3),
 suit:p(body.replace(/6 L/,'12 L').replace('37,6','40,12'),c)+p('M-14,-108 L0,-56 L14,-108Z',PAPER)+p('M-4,-102 L4,-102 L6,-68 L0,-58 L-6,-68Z','#e5382c')+p('M-14,-109 L-28,-88 L-18,-80 L0,-50 L18,-80 L28,-88 L14,-109 L0,-58Z',c)+ln('M0,-50 L0,10M18,-62 l12,-2',L,3),
 dress:p('M-34,-101 Q-42,-62 -30,-34 L-56,62 Q0,76 56,62 L30,-34 Q42,-62 34,-101 Q0,-114 -34,-101Z',c)+ln('M-30,-34 Q0,-26 30,-34M-14,-106 Q0,-92 14,-106M-18,0 L-24,46M12,-4 L18,48',L,3),
 puffer:p('M-22,-102 L-20,-122 Q0,-128 20,-122 L22,-102Z',c)+p('M-42,-101 Q-62,-84 -52,-66 Q-62,-48 -52,-32 Q-60,-10 -46,8 L46,8 Q60,-10 52,-32 Q62,-48 52,-66 Q62,-84 42,-101 Q0,-112 -42,-101Z',c)+ln('M-52,-66 Q0,-56 52,-66M-52,-32 Q0,-22 52,-32M0,-106 L0,8',L,3)}[k]}

const D=Math.PI/180,bend=(s,a1,a2,l1,l2)=>{const e=[s[0]+l1*Math.sin(a1*D),s[1]+l1*Math.cos(a1*D)],w=[e[0]+l2*Math.sin(a2*D),e[1]+l2*Math.cos(a2*D)];return[e,w]};
const f1=n=>n.toFixed(1),quad=(s,e,w)=>`M${f1(s[0])},${f1(s[1])} Q${f1(1.5*e[0]-.25*(s[0]+w[0]))},${f1(1.5*e[1]-.25*(s[1]+w[1]))} ${f1(w[0])},${f1(w[1])}`;
const half=(s,e,w)=>{const c=[1.5*e[0]-.25*(s[0]+w[0]),1.5*e[1]-.25*(s[1]+w[1])],k=.52,a=[s[0]+(c[0]-s[0])*k,s[1]+(c[1]-s[1])*k],b=[c[0]+(w[0]-c[0])*k,c[1]+(w[1]-c[1])*k],m=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];return`M${f1(s[0])},${f1(s[1])} Q${f1(a[0])},${f1(a[1])} ${f1(m[0])},${f1(m[1])}`};

// Poses: numbers only, so any pose can glide into any other. Angles: 0 is straight down, + is screen right.
const sin=Math.sin,POSE={
 idle:(t,c)=>({hy:-122+1.5*sin(t*2),tr:0,hr:2*sin(t*.9),look:.3*sin(t*.5),al1:-12,al2:-4+3*sin(t*2),ar1:14,ar2:c.hand&&OPT.hand[c.hand]!='boombox'?95+4*sin(t*2):6,ll1:-6,ll2:-3,lr1:6,lr2:3,th:1,side:0,y:0,mc:.8,mo:0,hap:0,br:0,hx:0}),
 walk:(t)=>{const a=t*7,k=q=>{const h=30*sin(q);return[h,h-34*Math.max(0,sin(q+2.1))]},A=k(a),B=k(a+Math.PI);return{...POSE.idle(t,{}),hy:-121+4*Math.abs(sin(a)),tr:4,look:.9,al1:28*sin(a),al2:28*sin(a)+22,ar1:-28*sin(a),ar2:-28*sin(a)+26,ll1:A[0],ll2:A[1],lr1:B[0],lr2:B[1],side:1,hr:3*sin(a*2),mc:1}},
 sit:(t,c)=>({...POSE.idle(t,c),hy:-108+1.2*sin(t*2),ll1:-40,ll2:-4,lr1:44,lr2:8,th:.62,al1:-18,al2:26+2*sin(t*2)}),
 think:(t)=>({...POSE.sit(t,{}),ar1:16,ar2:-158+2*sin(t*2),al1:-14,al2:58,hr:7+2*sin(t),look:.5+.3*sin(t*.8),mc:-.1,br:1}),
 cheer:(t)=>({...POSE.idle(t,{}),y:-34*Math.abs(sin(t*6)),al1:-146,al2:-172+12*sin(t*12),ar1:146,ar2:172-12*sin(t*12),ll1:-16,ll2:-8+14*sin(t*6),lr1:16,lr2:8-14*sin(t*6),mc:1,mo:1,hap:1,hr:5*sin(t*6)}),
 sad:(t)=>({...POSE.sit(t,{}),tr:4,hr:14+sin(t),look:.1,al1:-8,al2:10,ar1:8,ar2:-10,mc:-1,br:-1}),
 shrug:(t)=>({...POSE.idle(t,{}),al1:-32,al2:-122+4*sin(t*3),ar1:32,ar2:122-4*sin(t*3),hr:-9+2*sin(t*3),mc:.1,br:1}),
 dance:(t)=>{const b=t*4.2;return{...POSE.idle(t,{}),hx:14*sin(b),hy:-114+7*Math.abs(sin(b)),tr:-8*sin(b),hr:10*sin(b),al1:-60+50*sin(b),al2:-120+60*sin(b),ar1:60+50*sin(b),ar2:120+60*sin(b),ll1:-16-10*sin(b),ll2:-2-6*sin(b),lr1:16-10*sin(b),lr2:2-6*sin(b),mc:1,mo:.5,hap:1}},
 wave:(t,c)=>({...POSE.idle(t,c),ar1:138,ar2:172+22*sin(t*8),mc:1,mo:.35,hr:-4}),
 point:(t)=>({...POSE.idle(t,{}),ar1:66,ar2:78+6*sin(t*5),al1:-26,al2:32,look:.8,mc:1,mo:.2}),
 talk:(t,c)=>({...POSE.idle(t,c),al1:-30,al2:-80+14*sin(t*3.1),look:-.8,mo:.25+.45*Math.abs(sin(t*9)),mc:.7,hr:3*sin(t*2.3)}),
 listen:(t,c)=>({...POSE.idle(t,c),look:-.8,al1:-10,al2:40,mc:.5})};

const HALO='.hl *{fill:#fff!important;stroke:#fff!important}.hl .w{stroke-width:17px}';
class Rig{
 constructor(cfg,o={}){this.o=o;this.g=document.createElementNS('http://www.w3.org/2000/svg','g');this.x=o.x||0;this.y=o.y||0;this.s=o.s||1;this.flip=o.flip?-1:1;this.pose=o.pose||'idle';this.t0=o.t0||0;this.blink=Math.random()*4;this.set(cfg)}
 set(cfg){this.cfg=cfg;const v=k=>listOf(k)[cfg[k]]??listOf(k)[0],skin=v('skin'),hc=v('hairC'),tc=v('topC'),bc=v('botC'),top=v('top'),bot=top=='dress'?'skirt':v('bot'),[hb,hf]=hairArt(v('hair'),hc),head=v('head'),hand=v('hand');
  this.sl=SLEEVE[top];this.bot=bot;const tall=['curls','mohawk','bun','quiff'].includes(v('hair'));
  if(head!='none'&&head!='phones'&&head!='crown'&&['mohawk','bun','quiff'].includes(v('hair')))this.hat=1;
  const lw=bot=='wide'?37:bot=='slim'?27:20,limb=(id,w,c)=>`<path data-p="${id}" fill="none" stroke="${INK}" stroke-width="${w+8}" stroke-linecap="round"/><path data-p="${id}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,hl=(id,w)=>`<path data-p="${id}" fill="none" stroke-width="${w+22}" stroke-linecap="round"/>`;
  const bare=bot=='shorts'||bot=='skirt',legW=bare?17:lw,legC=bare?skin:bc,sw=this.sl[0],short=this.sl[1],armW=short?15:sw,armC=short?skin:(top=='overall'?(tc==PAPER?'#f4b52a':PAPER):tc),handDot=`<circle r="10" fill="${skin}" ${S}/>`;
  const shoe=p('M-11,-6 Q-12,8 -8,9 L25,9 Q28,-3 13,-6 L8,-13 L-9,-13Z',PAPER)+ln('M-8,4 L25,4',INK,2.5);
  const neck=`<rect x="-10" y="-124" width="20" height="26" fill="${skin}" ${S}/>`;
  const torso=(top=='turtle'||top=='puffer'?'':neck)+(bot=='skirt'&&top!='dress'?p('M-36,0 L-52,56 Q0,68 52,56 L36,0Z',bc)+ln('M-16,14 L-22,56M14,14 L20,56',lineOn(bc),3):'')+(top!='dress'?p(`M-36,-6 L-36,14 Q0,24 36,14 L36,-6Z`,bot=='skirt'?bc:bc):'')+topArt(top,tc)+(hand=='cat'?`<g transform="translate(-34,-104)">${catArt}</g>`:'');
  const hx=this.hat?'':hf;
  const headIn=(v('hair')=='hijab'?'':[-1,1].map(s=>`<ellipse cx="${s*32}" cy="4" rx="6" ry="8" fill="${skin}" ${S}/>`).join(''))+`<ellipse cx="0" cy="0" rx="32" ry="36" fill="${skin}" ${S}/>`;
  const fl=lineOn(skin);
  const feats=`<g data-g="feat"><g data-g="eyes"><ellipse cx="-12" cy="2" rx="3.6" ry="4.4" fill="${fl}"/><ellipse cx="12" cy="2" rx="3.6" ry="4.4" fill="${fl}"/></g><g data-g="hap">${ln('M-18,4 q6,-9 12,0M6,4 q6,-9 12,0',fl,3.5)}</g><path data-g="brow" fill="none" stroke="${fl}" stroke-width="3" stroke-linecap="round"/>${ln('M1,5 q5,6 -1,8',fl,3)}<path data-g="mouth" fill="${fl}" stroke="${fl}" stroke-width="3" stroke-linejoin="round"/></g>`;
  const hatHair=this.hat?p('M-33,6 Q-34,-20 -26,-24 L26,-24 Q34,-20 33,6 Q28,-8 24,-14 L-24,-14 Q-28,-8 -33,6Z',hc):'';
  const eyeW=v('face')=='none'?'':`<g data-g="spec">${faceArt(v('face'))}</g>`;
  const hatArt=headArt(head),headFull=headIn+(this.hat?hatHair:hx)+feats+eyeW+hatArt+(this.o.helmet?`<circle cx="0" cy="-8" r="62" fill="#fff" fill-opacity=".07" stroke="${INK}" stroke-width="4"/><path d="M-40,-34 Q-28,-54 -8,-58" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`:'');
  const silH=headIn+(this.hat?'':hf)+hatArt+(this.o.helmet?'<circle cx="0" cy="-8" r="62"/>':'');
  const W=s=>s.replace(/stroke-width="[\d.]+"/g,'class="w"');
  const h=this.o.halo===false?'':`<g class="hl"><g data-r="H">${W(hb)}</g>${hl('AL',armW)+hl('LL',legW)+hl('LR',legW)}<g data-r="FL">${W(shoe)}</g><g data-r="FR">${W(shoe)}</g><g data-r="T">${W(torso)}</g><g data-r="H">${W(silH)}</g>${hl('AR',armW)}<g data-r="G">${hand=='balloon'?'':W(handArt(hand))}</g><g data-r="HL">${W(handDot)}</g><g data-r="HR">${W(handDot)}</g></g>`;
  this.ta=short?0:sw*.5;this.tl=bare?0:lw*.5-2;
  const slv=id=>short?limb(id+'h',sw,tc):'',lg=id=>bot=='shorts'?limb(id+'h',36,bc):'';
  this.g.innerHTML=h+`<g data-r="H">${this.hat?'':hb}</g><g data-r="FL">${shoe}</g>${limb('LL',legW,legC)+lg('LL')}<g data-r="FR">${shoe}</g>${limb('LR',legW,legC)+lg('LR')}<g data-r="HL">${handDot}</g>${limb('AL',armW,armC)+slv('AL')}<g data-r="T">${torso}</g><g data-r="H">${headFull}</g><g data-r="G">${handArt(hand)}</g><g data-r="HR">${handDot}</g>${limb('AR',armW,armC)+slv('AR')}`;
  this.P={};this.T={};this.G={};this.g.querySelectorAll('[data-p]').forEach(e=>(this.P[e.dataset.p]??=[]).push(e));this.g.querySelectorAll('[data-r]').forEach(e=>(this.T[e.dataset.r]??=[]).push(e));this.g.querySelectorAll('[data-g]').forEach(e=>this.G[e.dataset.g]=e);
  this.c=null;this.step(this.t||0,1);return this}
 step(t,k=.2){this.t=t;const q=POSE[this.pose](t+this.t0,this.cfg);if(!this.c)this.c={...q};const c=this.c;for(const i in q)c[i]+=(q[i]-c[i])*k;
  const hy=c.hy+c.y,hx=c.hx,r=c.tr*D,rot=(x,y)=>[hx+x*Math.cos(r)-y*Math.sin(r),hy+x*Math.sin(r)+y*Math.cos(r)];
  const set=(id,d)=>this.P[id]?.forEach(e=>e.setAttribute('d',d)),tf=(id,v)=>this.T[id]?.forEach(e=>e.setAttribute('transform',v));
  const trim=(id,s,a1,a2,l1,l2,n)=>{const[e,w]=bend(s,a1,a2,l1,l2),z=[w[0]-n*Math.sin(a2*D),w[1]-n*Math.cos(a2*D)];set(id,quad(s,e,z));set(id+'h',half(s,e,w));return w};
  const ta=this.ta,tl=this.tl,wl=trim('AL',rot(-33,-90),c.al1,c.al2,45,46,ta),wr=trim('AR',rot(33,-90),c.ar1,c.ar2,45,46,ta);
  const fl=trim('LL',rot(-15,2),c.ll1,c.ll2,60*c.th,57,tl),fr=trim('LR',rot(15,2),c.lr1,c.lr2,60*c.th,57,tl);
  tf('T',`translate(${f1(hx)},${f1(hy)}) rotate(${f1(c.tr)})`);const hp=rot(0,-142);tf('H',`translate(${f1(hp[0])},${f1(hp[1])}) rotate(${f1(c.tr*.4+c.hr)})`);
  tf('HL',`translate(${f1(wl[0])},${f1(wl[1])})`);tf('HR',`translate(${f1(wr[0])},${f1(wr[1])})`);tf('G',`translate(${f1(wr[0])},${f1(wr[1])})`);
  const sd=c.side>.5?1:-1;tf('FL',`translate(${f1(fl[0])},${f1(fl[1]+6)}) scale(${sd},1)`);tf('FR',`translate(${f1(fr[0])},${f1(fr[1]+6)})`);
  const G=this.G,b=(t+this.blink)%3.7<.12?.1:1,lx=f1(c.look*8);G.feat.setAttribute('transform',`translate(${lx},0)`);G.spec?.setAttribute('transform',`translate(${lx},0)`);
  G.eyes.setAttribute('transform',`translate(0,${2-2*b}) scale(1,${b})`);G.eyes.style.display=c.hap>.5?'none':'';G.hap.style.display=c.hap>.5?'':'none';
  const m=c.mc*9;G.mouth.setAttribute('d',`M-9,${f1(20-m*.2)} Q0,${f1(20+m)} 9,${f1(20-m*.2)} Q0,${f1(20+m+c.mo*20)} -9,${f1(20-m*.2)}Z`);
  const br=c.br;G.brow.setAttribute('d',Math.abs(br)<.15?'':`M-18,${f1(-9-2*br)} L-7,${f1(-9-6*br*(br<0?1:.2))} M7,${f1(-11-(br>0?4*br:-6*br))} L18,${f1(-9-(br>0?3*br:2*br))}`);
  this.g.setAttribute('transform',`translate(${f1(this.x)},${f1(this.y)}) scale(${this.s*this.flip},${this.s})`)}
}

// ---- venues. Figures stand on y=770; the hot seat is x=700, the host x=930.
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r||0}" ${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const wall=(c,f,y=700)=>R(-2400,-2000,6400,2000+y,c)+R(-2400,y,6400,3000,f);
const chalk=(d,w=5,e='')=>ln(d,'#fff',w,e);
const lamp=(x,l,c,g)=>`<g class="swing" style="transform-origin:${x}px -200px">${ln(`M${x},-2000 L${x},${l}`,INK,4)}${P(`M${x-46},${l+38} Q${x-40},${l-8} ${x},${l-8} Q${x+40},${l-8} ${x+46},${l+38}Z`,c)}${C(x,l+42,13,g)}</g>`;
const V={
coffee:{bg:'#5d6440',ink:'#fff',swatch:['#5d6440','#dcb488','#f3e6cf'],host:mk(2,5,0,1,0,1,1,0,1,1),draw:()=>wall('#666d45','#c89a6c')+R(-2400,470,6400,230,'#565d38')+rep(90,i=>R(-2400+i*70,470,4,230,'#4c5231'))
 +P('M-200,-900 L420,-900 L980,700 L340,700Z','#7d8456')+P('M560,-900 L700,-900 L1260,700 L1110,700Z','#7d8456')+P('M340,700 L980,700 L1080,1000 L440,1000Z','#dbb084')+rep(12,i=>R(-2400,700+i*62,6400,3,'#b5885c'))
 +R(150,40,170,230,'#f6ecd8',6)+chalk('')+ln('M190,100 h90M190,130 h60M200,210 q35,26 70,0',INK,5)+C(212,170,5,INK)+C(258,170,5,INK)
 +R(1040,230,430,16,'#c89a6c')+rep(6,i=>P(`M${1070+i*66},230 v-40 h42 v40Z`,['#f6ecd8','#e5382c','#f4b52a','#f6ecd8','#1f3be0','#f6ecd8'][i]))+R(1040,340,430,16,'#c89a6c')+rep(4,i=>`<g>${R(1066+i*98,286,54,54,'#f6ecd8',8)}${R(1066+i*98,300,54,18,'#7a4a2c')}</g>`)
 +R(1010,540,900,190,'#ead6b4')+rep(26,i=>R(1022+i*34,556,4,174,'#d2b98f'))+R(990,520,940,26,'#a8703f',6)
 +R(1130,392,190,128,'#f28a2e',14)+R(1130,392,190,40,'#f6ecd8',12)+R(1160,452,130,68,'#7a2a14',6)+C(1156,412,8,INK)+C(1186,412,8,INK)+C(1290,412,8,INK)+P('M1206,484 h40 v22 q0,12 -20,12 q-20,0 -20,-12Z','#fff')+chalk('M1216,474 q-8,-12 0,-22 q8,-10 0,-22M1236,474 q-8,-12 0,-22',4,'class="steam"')
 +P('M330,700 l14,-90 h72 l14,90Z','#f6ecd8')+P('M380,612 Q300,560 310,470 Q372,500 380,612 Q372,480 400,410 Q438,500 384,612 Q410,520 470,490 Q470,570 380,612Z','#24452f')
 +lamp(470,120,'#e5382c','#fff1c4')+lamp(820,60,'#e5382c','#fff1c4')+lamp(1180,20,'#e5382c','#fff1c4'),npc:[[250,770,.86,'sit',mk(1,1,3,1,0,0,1,0,1,3),0],[1420,770,.86,'idle',mk(3,3,0,5,0,1,1,3,0,0),1]]},
street:{bg:'#f3b42a',ink:INK,swatch:['#f3b42a','#1f3be0','#e5382c'],host:mk(4,3,0,8,4,1,1,2,0,5),draw:()=>wall('#1f3be0','#eda51c')
 +`<g class="drift">${[[-300,-120],[500,-190],[1300,-80],[2100,-160]].map(([x,y])=>P(`M${x},${y} q20,-60 80,-40 q40,-60 100,-10 q60,-10 60,50Z`,'#fff')).join('')}</g>`
 +P('M-2400,-40 H4000 V700 H-2400Z','#f3b42a')+P('M-2400,-70 H4000 V-30 H-2400Z','#e09412')+rep(22,i=>R(-1500+i*220,30,90,120,INK,2)+R(-1492+i*220,38,34,104,'#1f3be0')+R(-1450+i*220,38,34,104,'#5f78ff'))
 +rep(44,i=>R(-1800+i*110,196,110,4,'#c97f08'))+R(420,214,760,84,'#e5382c',8)+R(432,226,736,60,'#1f3be0',4)+`<text x="800" y="273" text-anchor="middle" font-family="'Dela Gothic One',Rubik,Arial Black,sans-serif" font-size="46" fill="#f3b42a">24H · OPEN · 24H</text>`
 +rep(12,i=>P(`M${420+i*64},298 h64 v52 q-32,30 -64,0Z`,i%2?'#fff':'#e5382c'))
 +R(700,372,230,328,'#1f3be0')+R(722,392,186,308,'#0f1f8c')+R(740,410,150,150,'#f3b42a')+C(880,590,8,'#fff')
 +R(430,390,240,220,'#fff')+R(442,402,216,196,'#1f3be0')+rep(15,i=>`${R(456+(i%5)*40,414+Math.floor(i/5)*62,32,46,['#e5382c','#f3b42a','#fff'][i%3],4)}`)
 +P('M400,700 l24,-80 h270 l24,80Z','#a4310f')+rep(12,i=>C(436+i*22,616,15,['#e5382c','#ff8c1a','#6fae2c'][i%3]))
 +R(970,390,210,310,'#0f1f8c')+rep(4,i=>R(980,404+i*74,190,8,'#fff'))+rep(12,i=>R(986+(i%4)*47,422+Math.floor(i/4)*74,30,54,['#fff','#e5382c','#f3b42a','#5f78ff'][i%4],8))
 +R(1290,300,18,400,INK)+R(1262,180,74,170,INK,14)+C(1299,214,20,'#e5382c','class="lt a"')+C(1299,264,20,'#f3b42a','class="lt b"')+C(1299,314,20,'#35b56a','class="lt c"')
 +P('M260,700 v-78 q0,-30 28,-30 q28,0 28,30 v78Z','#e5382c')+R(246,640,84,18,'#e5382c',6)+R(-2400,700,6400,16,'#fff')+rep(26,i=>P(`M${-1800+i*200},716 l-60,300`,'none',`stroke="#d08a0c" stroke-width="4"`))
 +`<g class="pig">${P('M0,0 q10,-34 44,-28 q6,-22 24,-18 q12,2 10,14 l12,6 l-12,4 q-6,26 -40,26Z','#8f9bb8',`stroke="${INK}" stroke-width="4"`)}${C(66,-32,3,INK)}${ln('M34,4 v14M46,4 v14',INK,4)}</g>`,npc:[[330,770,.84,'idle',mk(5,3,0,0,4,2,2,5,2,0),0],[1420,770,.84,'idle',mk(3,1,3,1,0,3,4,0,0,2),1]]},
bar:{bg:'#6b1518',ink:'#fff',swatch:['#6b1518','#f0892b','#ffd48a'],host:mk(1,5,0,6,1,1,1,0,0,0),draw:()=>wall('#731a1a','#2c0a0c')
 +R(-2400,-2000,6400,2200,'#5b1214')+rep(5,i=>{const x=-260+i*430;return P(`M${x},560 V170 Q${x},10 ${x+170},10 Q${x+340},10 ${x+340},170 V560Z`,'#f0892b')+P(`M${x+16},560 V176 Q${x+16},28 ${x+170},28 Q${x+324},28 ${x+324},176 V560Z`,'#a8401a')+[210,340,470].map((y,r)=>R(x+16,y,308,10,'#ffd48a')+rep(7,j=>{const h=54+((i*5+j*3+r*2)%4)*10,c=['#ffd48a','#1c7a57','#e5382c','#fff4dc','#f4b52a','#1f3be0'][(i+j*2+r)%6];return R(x+30+j*42,y-h+18,26,h-18,c,6)+R(x+38+j*42,y-h,10,22,c)})).join('')})
 +R(-2400,560,6400,150,'#3d0e10')+rep(40,i=>R(-1500+i*110,582,86,108,'#4d1416',4))+R(-2400,540,6400,26,'#c5622a')+R(-2400,540,6400,7,'#ffb866')+R(-2400,690,6400,10,'#ffd48a')
 +`<g class="neon" transform="translate(-255,-260) scale(1.1)">${ln('M1130,70 L1290,70 L1210,170 L1210,250 M1170,250 h80',"#ffb7c8",9)}${C(1236,96,11,'#9be36b')}${ln('M1190,140 L1262,58','#ffd48a',5)}</g>`
 +P('M1052,540 l-20,-54 h72 l-20,54Z','#ffd48a')+P('M420,540 v-42 q0,-10 10,-10 h30 q10,0 10,10 v42Z','#fff4dc')+P('M500,-2000 L340,1100 L1060,1100 L900,-2000Z','#ffb866','opacity=".13"')
 +lamp(560,40,'#f0892b','#fff1c4')+lamp(1010,90,'#f0892b','#fff1c4')+lamp(150,70,'#f0892b','#fff1c4'),npc:[[330,770,.88,'sit',mk(4,10,0,7,4,0,1,0,3,0),0],[1360,770,.88,'sit',mk(2,5,3,3,1,1,1,0,1,1),1]]},
cinema:{bg:'#0e3a40',ink:'#fff',swatch:['#0e3a40','#e8432f','#fbeecb'],host:mk(3,9,5,6,4,1,1,0,1,4),draw:()=>wall('#0e3a40','#0a2a2f')
 +P('M-2400,-2000 H4000 V-60 H-2400Z','#0a2d32')+R(290,-20,1020,500,'#08242a',10)+R(310,0,980,460,'#fbeecb')
 +`<g>${ln('M310,230 H1290M800,0 V460','#d9c691',4)}${C(800,230,190,'none','stroke="#1a1613" stroke-width="6"')}${C(800,230,164,'none','stroke="#1a1613" stroke-width="6"')}<path class="sweep" d="M800,230 L800,36 A194,194 0 0 1 994,230Z" fill="#1a1613" opacity=".22" style="transform-origin:800px 230px"/><g class="flick">${chalk('')}${ln('M420,96 q24,-30 48,0 q24,30 48,0M1120,110 l16,34 l36,4 l-27,24 l8,36 l-33,-19 l-33,19 l8,-36 l-27,-24 l36,-4Z',INK,5)}</g></g>`
 +P('M310,0 L1290,0 L1500,-900 L1180,-900Z','#fff','opacity=".10" class="flick"')
 +[-1,1].map(s=>rep(5,i=>P(`M${800+s*(530+i*110)},-900 h${s*110} V700 h${s*-110} Q${800+s*(560+i*110)},300 ${800+s*(530+i*110)},-900Z`,i%2?'#e8432f':'#c22f20'))).join('')+P('M-2400,-900 H4000 V-60 Q2400,60 2000,-60 Q1600,60 1200,-60 Q800,60 400,-60 Q0,60 -400,-60 Q-1200,60 -2400,-60Z','#e8432f')
 +R(-2400,600,6400,120,'#0a2a2f')+rep(34,i=>P(`M${-1320+i*122},706 V600 Q${-1320+i*122},556 ${-1274+i*122},556 h18 Q${-1210+i*122},556 ${-1210+i*122},600 V706Z`,i%2?'#e8432f':'#d23a27')+R(-1318+i*122,664,106,42,'#9f2316',8))+R(-2400,706,6400,10,'#fbeecb','','opacity=".35"')
 +P('M1120,770 l-16,-96 h96 l-16,96Z','#fff')+rep(3,i=>P(`M${1116+i*26},770 l${-5+i*5},-96 h14 l${-2+i*2},96Z`,'#e8432f'))+rep(9,i=>C(1110+i*11,668-(i%3)*12,13,i%2?'#fff':'#f7d774')),npc:[[340,740,.8,'sit',mk(2,0,5,2,3,0,1,0,0,0),0],[1330,740,.8,'sit',mk(5,8,0,1,0,1,1,1,0,0),1]]},
talkshow:{bg:'#2340e0',ink:'#fff',swatch:['#2340e0','#ff8a1f','#ffd1dc'],host:mk(1,10,3,6,2,1,1,0,0,0),draw:()=>wall('#2340e0','#f7b7c6')
 +R(200,40,1200,470,'#0c1240',12)+C(1220,150,46,'#ffe9a8')+rep(15,i=>{const h=120+((i*67)%210),x=220+i*78;return R(x,510-h,74,h,i%2?'#1c2a86':'#16206a')+rep(Math.floor(h/36)*3,j=>(i*3+j*5)%4?R(x+10+(j%3)*20,522-h+Math.floor(j/3)*36,10,16,'#ffd86b','',(i+j)%7==0?'class="tw"':''):'')})
 +[200,600,1000,1390].map(x=>R(x-6,30,18,490,'#fff')).join('')+R(180,500,1240,20,'#fff')+rep(3,i=>P(`M${-120+i*0},700`,'none'))
 +[-1,1].map(s=>P(`M${800+s*680},-900 h${s*260} V700 h${s*-200} Q${800+s*730},200 ${800+s*680},-900Z`,'#ff8a1f')+P(`M${800+s*790},-900 h${s*60} V700 h${s*-46}Z`,'#e06a08')).join('')
 +`<ellipse cx="820" cy="800" rx="620" ry="92" fill="#f4b52a"/><ellipse cx="820" cy="800" rx="520" ry="72" fill="#ffd05c"/>`
 +P('M440,740 v-120 q0,-60 60,-60 h260 q60,0 60,60 v120Z','#ff8a1f')+P('M400,752 v-70 q0,-34 36,-34 q34,0 34,34 v24 h320 v-24 q0,-34 34,-34 q36,0 36,34 v70Z','#e96a0a')
 +R(1070,590,300,150,'#fff',10)+R(1050,570,340,26,'#0c1240',8)+C(1220,664,40,'#f4b52a')+P('M1126,570 v-34 h34 v34Z','#e5382c')+ln('M1160,544 q16,0 16,10 q0,10 -16,10','#e5382c',6)
 +R(600,-40,400,72,INK,14)+`<text x="800" y="13" text-anchor="middle" font-family="'Dela Gothic One',Rubik,Arial Black,sans-serif" font-size="42" fill="#ff5147" class="neon">ON AIR</text>`
 +[320,1280].map((x,i)=>`<g class="swing" style="transform-origin:${x}px -160px">${R(x-34,-170,68,54,INK,8)}${P(`M${x-26},-116 h52 l${i?-180:300},900 h-240Z`,'#fff','opacity=".12"')}</g>`).join(''),npc:[[250,770,.84,'idle',mk(4,2,0,0,1,1,1,1,0,4),0]]},
laundry:{bg:'#f5b3c0',ink:INK,swatch:['#f5b3c0','#7fd0c0','#e5382c'],host:mk(2,2,1,0,8,2,2,0,0,3),draw:()=>wall('#f5b3c0','#8fd8c9')
 +rep(52,i=>R(-2400+i*124,-2000,2,2600,'#eb9fb0'))+rep(12,i=>R(-2400,-340+i*80,6400,2,'#eb9fb0'))+rep(120,i=>{const c=i%30,r=Math.floor(i/30);return(c+r)%2?R(-1100+c*130,700+r*62,130,62,'#fff'):''})
 +`<g class="neon">${ln('M560,110 q50,-60 90,-10 q20,30 -20,60 l-74,72 h110M740,86 v80 h84M810,86 v146M900,86 v146M900,160 h80M980,86 v146','#e5382c',14)}</g>`
 +rep(8,i=>{const x=60+i*200,cl=['#1f3be0','#f4b52a','#e5382c','#1c7a57','#7b5cd6','#f4b52a','#1f3be0','#e5382c'][i];return R(x-14,404,196,300,'#fff',12)+R(x-14,404,196,56,'#e9f4f1',10)+C(x+14,432,8,INK)+C(x+40,432,8,'#e5382c')+R(x+90,422,70,20,INK,4)+R(x+98,427,30,9,'#7dffb4','','class="tw"')+C(x+84,576,80,'#7fd0c0')+C(x+84,576,64,'#0f2f3b')+`<g class="spin" style="transform-origin:${x+84}px 576px;animation-duration:${1.6+i%3*.7}s">${P(`M${x+40},596 q20,-40 50,-20 q36,-30 44,20 q-10,40 -50,36 q-40,4 -44,-36Z`,cl)}${P(`M${x+60},552 q24,-24 44,0 q-10,22 -44,0Z`,'#fff')}</g>`+ln(`M${x+42},546 q12,-26 36,-32`,'#fff',6)})
 +R(-2400,390,6400,16,'#e5382c')+P('M1120,770 l-18,-80 h150 l-18,80Z','#f4b52a')+P('M1108,694 q20,-46 60,-22 q30,-36 70,22Z','#fff')+P('M1150,690 q30,-40 60,4Z','#1f3be0')
 +rep(6,i=>C(420+i*150,330-(i%3)*70,10+i%3*7,'#fff',`opacity=".75" class="bub" style="animation-delay:${-i*.9}s"`)),npc:[[330,770,.86,'idle',mk(1,0,4,2,1,1,2,0,2,2),0],[1400,770,.86,'idle',mk(5,3,0,3,3,1,1,1,0,0),1]]},
train:{bg:'#2b2f73',ink:'#fff',swatch:['#2b2f73','#ffcf5a','#ff7d6b'],host:mk(1,4,9,6,2,1,1,2,0,0),draw:()=>wall('#3a3f95','#22265c')
 +R(-2400,60,6400,390,'#0f1238')+`<g>${C(1080,150,44,'#ffe9a8')}<g class="roll s1">${rep(12,i=>P(`M${-1200+i*400},450 L${-1000+i*400},${230+(i%3)*30} L${-800+i*400},450Z`,'#272c74'))}</g><g class="roll s2">${rep(24,i=>R(-1200+i*200,340+(i%4)*18,110,130,'#1a1e55')+rep(4,j=>(i%6+j*2)%3?R(-1186+i*200+(j%2)*46,358+(i%4)*18+(j>1?38:0),18,22,'#ffcf5a'):''))}</g><g class="roll s3">${rep(12,i=>R(-1200+i*400,60,14,400,'#05071c'))}</g></g>`
 +R(-2400,460,6400,240,'#3a3f95')+R(-2400,-2000,6400,2070,'#3a3f95')+R(-2400,40,6400,26,'#e8ebff')+R(-2400,446,6400,22,'#e8ebff')+rep(14,i=>R(-1500+i*420,40,64,430,'#3a3f95')+R(-1500+i*420,40,8,430,'#e8ebff')+R(-1444+i*420,40,8,430,'#e8ebff'))
 +R(-2400,-20,6400,10,'#e8ebff')+rep(26,i=>`<g class="swing" style="transform-origin:${-1200+i*140}px -14px;animation-delay:${-i*.13}s">${ln(`M${-1200+i*140},-14 v64`,'#ffcf5a',7)}${C(-1200+i*140,74,22,'none','stroke="#fff" stroke-width="9"')}</g>`)
 +rep(14,i=>R(-1420+i*420,540,340,170,'#ff7d6b',26)+R(-1420+i*420,630,340,80,'#e65c4c',18)+R(-1252+i*420,552,4,80,'#e65c4c'))+R(-2400,700,6400,12,'#ffcf5a')+rep(3,i=>P(`M${200+i*420},712 l340,0 l120,300 h-520Z`,'#ffcf5a','opacity=".10"')),npc:[[270,770,.86,'sit',mk(3,6,0,2,1,0,1,1,0,2),0],[1400,770,.86,'sit',mk(1,9,7,3,9,0,1,0,1,3),1]]},
moon:{bg:'#17122e',ink:'#fff',swatch:['#17122e','#ff8f6b','#c5b6ea'],host:mk(4,3,1,8,0,1,0,0,4,0),helmet:1,draw:()=>wall('#17122e','#b7a7e0')
 +rep(90,i=>C(-900+(i*733)%3400,-700+(i*397)%1280,2+(i%3)*1.6,'#fff',i%4==0?`class="tw" style="animation-delay:${-i*.17}s"`:''))
 +C(1090,150,230,'#ff8f6b')+P('M876,64 Q1080,130 1300,60 L1316,110 Q1080,180 862,120Z','#ffb08f')+P('M862,190 Q1080,260 1318,180 L1300,240 Q1080,310 880,244Z','#e56a4c')+`<ellipse cx="1090" cy="160" rx="350" ry="58" fill="none" stroke="#ffe0a8" stroke-width="18" transform="rotate(-14 1090 160)"/>`+P('M862,130 A230,230 0 0 1 1318,140 Q1080,150 862,130Z','#ff8f6b')+P('M876,64 Q1080,130 1300,60 L1310,96 Q1080,166 866,106Z','#ffb08f')
 +P('M-2400,700 V560 Q-1500,480 -900,590 Q-200,500 260,600 Q700,520 1100,610 Q1600,520 2100,600 Q3000,520 4000,600 V700Z','#8f7fc4')
 +P('M240,710 v-70 q0,-170 170,-170 q170,0 170,170 v70Z','#eae4ff')+P('M410,470 q170,0 170,170 v70 h-90 v-70 q0,-120 -80,-170Z','#cdbff2')+P('M350,710 v-76 q0,-58 58,-58 q58,0 58,58 v76Z','#1f3be0')+R(402,390,8,90,'#eae4ff')+C(406,386,12,'#ff5147','class="tw"')
 +`<ellipse cx="560" cy="860" rx="170" ry="26" fill="#a392d2"/><ellipse cx="1180" cy="800" rx="120" ry="18" fill="#a392d2"/><ellipse cx="880" cy="960" rx="230" ry="32" fill="#a392d2"/><ellipse cx="180" cy="800" rx="90" ry="15" fill="#a392d2"/>`
 +R(1296,540,8,176,'#fff')+P('M1304,544 h112 q-18,32 0,64 h-112Z','#f4b52a')+ln('M1330,566 q24,22 52,0',INK,5)
 +P('M1090,700 l20,-60 h110 l26,60Z','#f4b52a')+C(1110,708,24,INK)+C(1228,708,24,INK)+C(1110,708,9,'#fff')+C(1228,708,9,'#fff')+ln('M1200,640 v-46 l26,-16','#fff',6),npc:[]}
};
const VK=Object.keys(V);
const stool=(x,y=770,c='#e5382c')=>`<g>${ln(`M${x-30},${y+4} L${x-18},${y-92}M${x+30},${y+4} L${x+18},${y-92}`,'#fff',20)}${R(x-46,y-114,92,30,'#fff',14)}${ln(`M${x-30},${y+4} L${x-18},${y-92}M${x+30},${y+4} L${x+18},${y-92}M${x-25},${y-34} H${x+25}`,INK,8)}<rect x="${x-38}" y="${y-106}" width="76" height="18" rx="9" fill="${c}" stroke="${INK}" stroke-width="4.5"/></g>`;

// the room only winners see
function jackpotArt(){const rays=rep(20,i=>`<path d="M800,430 L${800+2600*Math.cos(i*18*D)},${430+2600*Math.sin(i*18*D)} L${800+2600*Math.cos((i*18+9)*D)},${430+2600*Math.sin((i*18+9)*D)}Z" fill="#f4b52a"/>`);
 const coin=(x,y,r=26)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.42}" fill="#f4b52a" stroke="${INK}" stroke-width="4"/><ellipse cx="${x}" cy="${y-3}" rx="${r*.55}" ry="${r*.2}" fill="#ffd977"/>`;
 let pile='';for(let r=0;r<9;r++)for(let i=-12;i<=12;i++){const lim=1-Math.abs(i)/13;if(r<lim*9+((i*i+r)%2))pile+=coin(800+i*46+(r%2)*22,1010-r*24,30)}
 const ball=(x,y,n,c,i)=>`<g class="jump" style="animation-delay:${-i*.21}s;animation-duration:${.7+i%4*.13}s"><circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="12" fill="#fff"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Rubik,Arial,sans-serif" font-weight="700" font-size="15" fill="${INK}">${n}</text></g>`;
 return{back:R(-2400,-2000,6400,6000,'#1f3be0')+`<g class="spin slow" style="transform-origin:800px 430px">${rays}</g>`+C(800,430,330,'#fff')+C(800,430,300,'#ff5147')
 +`<g class="drum"><path d="M1130,760 l26,-90 h148 l26,90Z" fill="#e5382c" ${S}/><circle cx="1230" cy="540" r="140" fill="#dff1fb" ${S}/>${[[1170,600,7],[1220,630,12],[1280,606,3],[1190,540,18],[1250,560,9],[1300,540,15],[1230,500,5],[1160,500,11]].map(([x,y,n],i)=>ball(x,y,n,['#f4b52a','#e5382c','#1f3be0','#1c7a57'][i%4],i)).join('')}<path d="M1140,470 q30,-60 90,-70" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="1230" cy="724" r="30" fill="#f4b52a" ${S}/><circle cx="1230" cy="724" r="19" fill="#fff"/><text x="1230" y="732" text-anchor="middle" font-family="Rubik,Arial,sans-serif" font-weight="700" font-size="22" fill="${INK}">20</text></g>`
 +[300,1300].map((x,i)=>`<g class="beam" style="transform-origin:${x}px -260px;animation-delay:${-i*1.3}s"><path d="M${x},-260 l-150,1500 h300Z" fill="#fff" opacity=".22"/></g>`).join('')
 +rep(26,i=>C(-300+i*88,-60+40*sin(i*.6),13,'#fff',`class="tw" style="animation-delay:${-i*.1}s" stroke="${INK}" stroke-width="4"`)),
 front:pile+R(-2400,1010,6400,2000,'#e09412')}}
function cheque(t1,t2){return`<g class="chq">${R(-196,-84,392,168,'#fff',12)}<rect x="-184" y="-72" width="368" height="144" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-184" y="-72" width="368" height="34" fill="#1f3be0" stroke="${INK}" stroke-width="5"/><text x="0" y="-48" text-anchor="middle" font-family="'Dela Gothic One',Rubik,Arial Black,sans-serif" font-size="19" fill="#fff">SMART CASUAL</text><text x="0" y="28" text-anchor="middle" font-family="'Dela Gothic One',Rubik,Arial Black,sans-serif" font-size="50" fill="${INK}" data-chq>${t1}</text>${ln('M-160,56 h120M60,50 q14,-22 24,0 q10,18 24,-4 q12,-12 40,4',INK,3)}</g>`}

const DOODLES=['M0,-26 L7,-8 L26,-8 L11,4 L17,23 L0,12 L-17,23 L-11,4 L-26,-8 L-7,-8Z','M-22,0 Q-22,-22 0,-22 Q22,-22 22,0 Q22,22 0,22 Q-22,22 -22,0M-8,-6 v2M8,-6 v2M-10,6 q10,10 20,0','M4,-28 L-14,4 L0,4 L-6,28 L16,-6 L2,-6Z','M0,22 Q-30,0 -20,-16 Q-8,-28 0,-10 Q8,-28 20,-16 Q30,0 0,22Z','M-10,12 Q-22,-2 -14,-16 Q0,-32 14,-16 Q22,-2 10,12 L10,20 L-10,20ZM-8,27 h16','M0,-26 v14M0,12 v14M-26,0 h14M12,0 h14M-18,-18 l9,9M18,18 l-9,-9M18,-18 l-9,9M-18,18 l9,-9','M-24,14 L-28,-14 L-12,0 L0,-20 L12,0 L28,-14 L24,14Z'];
const RAIN='M-30,0 Q-40,-22 -16,-24 Q-4,-44 18,-28 Q42,-26 32,0ZM-18,14 l-5,14M2,14 l-5,14M22,14 l-5,14';

// ---- animated pictures for some questions; .rev parts appear with the answer
const cw=(c,e='')=>`fill="${c}" stroke="${INK}" stroke-width="3" ${e}`,B='#1f3be0',Y='#f4b52a',RR='#e5382c';
const gear=(x,y,r,c,cls,dur)=>`<g class="${cls}" style="transform-origin:${x}px ${y}px;animation-duration:${dur}s">${rep(8,i=>`<rect x="${x-5}" y="${y-r-7}" width="10" height="12" rx="2" ${cw(c)} transform="rotate(${i*45} ${x} ${y})"/>`)}<circle cx="${x}" cy="${y}" r="${r}" ${cw(c)}/><circle cx="${x}" cy="${y}" r="6" ${cw('#fff')}/><path d="M${x},${y-10} V${y-r+4}" stroke="${INK}" stroke-width="3"/></g>`;
const curve=(f,x0,x1,n=40)=>rep(n+1,i=>{const x=x0+(x1-x0)*i/n;return(i?'L':'M')+x.toFixed(1)+','+f(x).toFixed(1)});
const axes='<path d="M40,14 V140 H300" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>';
const VIZ={
0:()=>`<rect x="-500" width="1320" height="160" fill="#17122e"/>${rep(22,i=>C((i*71)%320,(i*43)%160,1.6,'#fff','class="tw"'))}<circle cx="160" cy="80" r="52" ${cw('#fff4cf')}/><circle cx="144" cy="66" r="10" fill="#e5d49b"/><circle cx="180" cy="92" r="14" fill="#e5d49b"/><circle cx="156" cy="106" r="7" fill="#e5d49b"/><g class="rev"><circle cx="24" cy="24" r="16" fill="${Y}"/>${ln('M46,34 L100,58',Y,4,'class="dash"')}</g>`,
1:()=>{let pts=[];const a=88,b=68,e=Math.sqrt(1-b*b/(a*a));let M=0;const N=48;for(let i=0;i<=N;i++){M=2*Math.PI*i/N;let E=M;for(let k=0;k<20;k++)E=M+e*Math.sin(E);pts.push([160+a*Math.cos(E),80+b*Math.sin(E)])}
 const d=pts.map((q,i)=>(i?'L':'M')+q.map(n=>n.toFixed(1)).join(',')).join(' ');const kp=pts.map((_,i)=>{let s=0,t=0;for(let j=1;j<pts.length;j++){const l=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);t+=l;if(j<=i)s+=l}return(s/t).toFixed(4)}).join(';');
 return`<rect x="-500" width="1320" height="160" fill="#17122e"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 6"/><circle cx="${(160+a*e).toFixed(1)}" cy="80" r="15" ${cw(Y)}/><circle r="9" ${cw('#8fc9e8')}><animateMotion dur="4.5s" repeatCount="indefinite" path="${d}" calcMode="linear" keyPoints="${kp}" keyTimes="${pts.map((_,i)=>(i/N).toFixed(4)).join(';')}"/></circle>`},
2:()=>`<rect x="-500" width="1320" height="160" fill="#b98a6a"/><circle cx="160" cy="92" r="70" fill="#8fb6d6"/><circle cx="160" cy="92" r="42" fill="#b9dcf2"/><circle cx="160" cy="92" r="15" fill="#fff" class="sink"/><path d="M-500,112 H0 Q80,96 160,110 T320,104 H820 V160 H-500Z" fill="#6e3a24"/><path d="M-500,134 H0 Q90,120 180,134 T320,128 H820 V160 H-500Z" fill="#4e2617"/>`,
5:()=>axes+`<path class="draw" pathLength="1" d="M50,124 C110,120 120,40 170,34 C220,30 230,112 290,122" fill="none" stroke="${RR}" stroke-width="5"/><path class="draw d2" pathLength="1" d="M50,132 C116,130 124,66 172,60 C220,56 232,122 290,130" fill="none" stroke="${B}" stroke-width="5"/><g transform="translate(120,26)"><path d="M-9,4 L0,26 L9,4Z" ${cw(Y)}/><circle r="10" ${cw('#f39ab4')}/></g><g transform="translate(244,58)">${ln('M-16,10 q8,-8 16,0 q8,8 16,0',B,4)}<circle cx="0" cy="-8" r="6" ${cw('#fff')}/></g><g class="rev"><circle cx="280" cy="26" r="13" ${cw(Y)}/>${ln('M280,4 v5M280,43 v5M258,26 h5M297,26 h5',INK,3)}</g>`,
15:()=>`<circle cx="160" cy="80" r="72" ${cw('#d98b3a')}/><circle cx="160" cy="80" r="61" ${cw('#ffd977')}/>${[[130,50],[184,60],[150,104],[196,100],[118,88],[160,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" ${cw(RR)}/>`).join('')}<g class="hid">${[0,60,120].map((a,i)=>`<path class="draw" style="animation-delay:${i*.5}s" pathLength="1" d="M160,8 V152" transform="rotate(${a} 160 80)" stroke="#fff" stroke-width="6"/>`).join('')}</g><g class="rev"><path d="M112,18 L186,150M208,18 L134,150M84,96 L236,96" stroke="#fff" stroke-width="6"/></g>`,
17:()=>[0,1,2].map(i=>`<g transform="translate(${52+i*82},14)"><rect width="56" height="122" ${cw([RR,B,Y][i])}/><circle cx="44" cy="66" r="4" fill="#fff"/><text x="28" y="42" text-anchor="middle" font-family="Rubik,Arial" font-weight="700" font-size="24" fill="#fff">${i+1}</text>${i==2?`<g class="open"><rect width="56" height="122" ${cw('#3a322b')}/>${ln('M20,54 l16,16M36,54 l-16,16','#fff',5)}</g>`:''}</g>`).join('')+ln('M20,138 H300',INK,4)+`<path d="M74,150 l6,-9 l6,9Z" fill="${INK}"/>`,
19:()=>{const n=34,q=Array.from({length:n},(_,i)=>{const r=16+Math.sqrt(i)*11.5,a=i*2.4;return[160+r*1.75*Math.cos(a),80+r*.86*Math.sin(a)]});return q.map((a,i)=>`<path class="fade" style="animation-delay:${i*.07}s" d="M160,80 L${a.map(f1)}" stroke="#c9c3b8" stroke-width="1.6"/>`).join('')+q.map((a,i)=>`<circle class="pop" style="animation-delay:${i*.07}s;transform-origin:${a.map(v=>f1(v)+'px').join(' ')}" cx="${f1(a[0])}" cy="${f1(a[1])}" r="${i<5?8:5}" ${cw([B,Y,RR,'#8fc9e8'][i%4])}/>`).join('')+`<circle cx="160" cy="80" r="14" ${cw('#fff')}/><circle cx="155" cy="78" r="2" fill="${INK}"/><circle cx="165" cy="78" r="2" fill="${INK}"/>${ln('M155,85 q5,4 10,0',INK,2.5)}`},
24:()=>{const c=[B,'#1c9a9a','#35a854','#9ccb3b','#f7e04b','#f8b21f','#f28a1c','#ee5a24','#e5382c','#c2286b','#7b3fb0','#4a3fc4'];return rep(12,i=>{const a=(i*30-105)*D,b=(i*30-75)*D,pt=(r,g)=>`${f1(160+r*Math.cos(g))},${f1(80+r*Math.sin(g))}`,d=`M${pt(32,a)} L${pt(72,a)} A72,72 0 0 1 ${pt(72,b)} L${pt(32,b)} A32,32 0 0 0 ${pt(32,a)}Z`;return`<path d="${d}" ${cw(i?'#efeae0':c[0])}/>`+(i?`<path class="rev" d="${d}" ${cw(c[i])}/>`:'')})+`<text class="hid" x="160" y="140" text-anchor="middle" font-family="Rubik,Arial" font-weight="700" font-size="22" fill="${INK}">?</text>`},
30:()=>gear(48,84,24,B,'spin',3)+[1,2,3].map(i=>gear(48+i*56,84,24,['#fff','#fff','#fff','#fff'][i],i%2?'spin rv late':'spin late',3)).join('')+gear(272,84,24,Y,'spin late',3)+ln('M26,44 q22,-22 44,0 l0,-11 M70,44 l-11,1',RR,4)+`<text class="hid" x="272" y="44" text-anchor="middle" font-family="Rubik,Arial" font-weight="700" font-size="26" fill="${INK}">?</text>`,
31:()=>ln('M70,12 H250',INK,6)+[[110,12,Y],[210,20,RR]].map(([x,r,c],i)=>`<g class="pend" style="transform-origin:${x}px 12px">${ln(`M${x},12 V118`,INK,3)}<circle cx="${x}" cy="122" r="${r}" ${cw(c)}/></g>`).join(''),
34:()=>[1,0,1,1].map((b,i)=>{const x=70+i*60;return ln(`M${x},0 V46`,INK,3)+(b?`<circle cx="${x}" cy="84" r="38" fill="${Y}" opacity=".35" class="tw"/>`:'')+`<rect x="${x-9}" y="44" width="18" height="14" ${cw(INK)}/><path d="M${x-10},58 Q${x-26},78 ${x-16},98 Q${x},112 ${x+16},98 Q${x+26},78 ${x+10},58Z" ${cw(b?Y:'#d9d4c8')}/><text class="rev" x="${x}" y="142" text-anchor="middle" font-family="Rubik,Arial" font-weight="700" font-size="22" fill="${INK}">${b?[8,4,2,1][i]:0}</text>`}).join(''),
37:()=>rep(6,i=>`<path d="M${40+i*48},12 V148" stroke="#e2dccf" stroke-width="2"/>`)+[[40,18,80,1],[120,46,100,1],[120,74,48,0],[220,102,70,1],[172,130,40,0]].map(([x,y,w,k],i)=>`<g class="grow" style="transform-origin:${x}px 0;animation-delay:${i*.18}s"><rect x="${x}" y="${y}" width="${w}" height="18" rx="6" ${cw(k?RR:'#d9d4c8')}/></g>`).join('')+ln('M120,36 v10M220,64 v38',RR,3),
42:()=>{const l=(y,s,c)=>ln(`M90,${y} H230M${90+s*18},${y-16} L90,${y} L${90+s*18},${y+16}M${230-s*18},${y-16} L230,${y} L${230-s*18},${y+16}`,c,5);return l(48,1,B)+l(112,-1,RR)+`<g class="rev">${ln('M90,20 V140M230,20 V140',INK,2,'stroke-dasharray="4 6"')}</g>`},
43:()=>axes+`<path class="draw" pathLength="1" d="${curve(x=>140-112*Math.exp(-(x-44)/46),44,296)}" fill="none" stroke="${RR}" stroke-width="5"/><path class="rev" d="M44,28 ${curve(x=>140-112*(1-.62*(1-Math.exp(-(x-44)/34))),44,92).replace('M','L')} L92,28 ${curve(x=>140-112*(1-.36*(1-Math.exp(-(x-92)/44))),92,162).replace('M','L')} L162,28 ${curve(x=>140-112*(1-.18*(1-Math.exp(-(x-162)/60))),162,296).replace('M','L')}" fill="none" stroke="${B}" stroke-width="4"/>`,
46:()=>axes+rep(11,i=>{const h=44*Math.pow(1.07,i);return`<g class="growy" style="transform-origin:0 140px;animation-delay:${i*.09}s"><rect x="${50+i*22}" y="${f1(140-h)}" width="15" height="${f1(h)}" ${cw(Y)}/></g>`})+`<g class="rev">${ln('M44,52 H296',RR,3,'stroke-dasharray="5 6"')}<rect x="270" y="${f1(140-44*Math.pow(1.07,10))}" width="15" height="${f1(44*Math.pow(1.07,10))}" ${cw(RR)}/></g>`,
48:()=>`<g font-family="'Dela Gothic One',Rubik,Arial Black,sans-serif" font-size="104" fill="${INK}"><text x="58" y="118">A</text><text x="152" y="118" class="kern">V</text></g>${ln('M40,130 H280',B,3)}<g class="kern2">${ln('M140,20 v12M140,26 h24M164,20 v12',RR,3)}</g>`,
49:()=>{const y=v=>140-(v-99)/5.4*122;return axes+[99,101,103].map(v=>`<text x="34" y="${f1(y(v)+5)}" text-anchor="end" font-family="Rubik,Arial" font-size="13" fill="${INK}">${v}</text>`).join('')+[[100,'#c9c3b8'],[101.2,'#c9c3b8'],[102.5,'#c9c3b8'],[104,RR]].map(([v,c],i)=>`<g class="growy" style="transform-origin:0 140px;animation-delay:${i*.15}s"><rect x="${62+i*60}" y="${f1(y(v))}" width="40" height="${f1(140-y(v))}" ${cw(c)}/></g>`).join('')+`<circle class="rev" cx="26" cy="136" r="17" fill="none" stroke="${B}" stroke-width="4"/>`},
51:()=>`<rect x="-500" y="24" width="1320" height="112" fill="${INK}"/><g class="film">${rep(20,i=>`<g transform="translate(${(i-6)*72},0)">${rep(3,j=>`<rect x="${8+j*24}" y="31" width="12" height="9" rx="2" fill="#fff"/><rect x="${8+j*24}" y="120" width="12" height="9" rx="2" fill="#fff"/>`)}<rect x="6" y="48" width="60" height="64" rx="4" fill="${[Y,'#8fc9e8'][i%2]}"/><circle cx="36" cy="${74-(i%4==1||i%4==3?6:i%4==2?14:0)}" r="9" ${cw(RR)}/>${ln('M12,104 H60',INK,3)}</g>`)}</g>`,
53:()=>ln('M20,80 H300','#d9d4c8',2)+`<path class="draw" pathLength="1" d="${curve(x=>80-34*Math.sin((x-20)/280*Math.PI*6),20,300,120)}" fill="none" stroke="${B}" stroke-width="5"/><path class="draw d2" pathLength="1" d="${curve(x=>80-34*Math.sin((x-20)/280*Math.PI*12),20,300,160)}" fill="none" stroke="${RR}" stroke-width="4"/>`,
57:()=>`<rect x="-500" width="1320" height="160" fill="#8fc9e8"/>${rep(8,i=>ln(`M${120+i*12},90 q${(i-3.5)*12},30 ${(i-3.5)*16},52`,INK,15)+ln(`M${120+i*12},90 q${(i-3.5)*12},30 ${(i-3.5)*16},52`,'#f39ab4',9))}<path d="M112,100 Q100,18 162,16 Q222,18 210,100 Q160,112 112,100Z" ${cw('#f39ab4')}/><circle cx="142" cy="74" r="5" fill="${INK}"/><circle cx="180" cy="74" r="5" fill="${INK}"/>${ln('M154,84 q7,6 14,0',INK,3)}<g class="rev">${[[134,44],[162,34],[190,44]].map(([x,y])=>`<g class="beat" style="transform-origin:${x}px ${y}px"><path d="M${x},${y+10} q-15,-11 -9,-18 q6,-5 9,2 q3,-7 9,-2 q6,7 -9,18Z" ${cw(B)}/></g>`).join('')}</g>`
};
