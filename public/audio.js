// Walk-on music and sound effects, synthesised in the browser. No audio files.
const Snd=(()=>{let ac,out,lp,mus,tap,track=null,step=0,next=0,timer,on=true,noise;
 const T={
 lofi:{bpm:76,sw:.16,k:'x..x....x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',ch:[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]],cp:'x.....x...x.....',bp:'x......x..x.....',v:'tri',ld:'......x.....x.x.'},
 disco:{bpm:118,sw:0,k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',ch:[[57,60,64],[62,65,69],[55,59,62],[52,56,59]],cp:'..x..x....x..x..',bp:'x.x.x.x.x.x.x.x.',oct:1,v:'saw',ld:'x...x..x....x...'},
 jazz:{bpm:128,sw:.3,k:'x.......x.......',s:'......x.......x.',h:'x...x.x.x...x.x.',ch:[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,61,64,67]],cp:'..x......x......',bp:'x...x...x...x...',walk:1,v:'tri',ld:'....x.x...x.x..x'},
 synth:{bpm:104,sw:0,k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',ch:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],cp:'x...............',bp:'x.x.x.x.x.x.x.x.',v:'saw',arp:1,ld:'xxxxxxxxxxxxxxxx'},
 bossa:{bpm:132,sw:0,k:'x..xx..xx..xx..x',s:'x..x..x...x..x..',rim:1,h:'x.x.x.x.x.x.x.x.',ch:[[62,65,69,72],[55,59,62,65],[60,64,67,71],[60,64,67,69]],cp:'x..x..x...x..x..',bp:'x..xx..xx..xx..x',v:'tri',ld:'..x...x.....x...'},
 chip:{bpm:146,sw:0,k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',ch:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],cp:'................',bp:'x.x.x.x.x.x.x.x.',v:'sq',arp:1,ld:'x.xxx.x.x.xxx.xx'}};
 const hz=n=>440*Math.pow(2,(n-69)/12);
 function init(){if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
  out=ac.createGain();const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);tap=ac.createMediaStreamDestination?.();if(tap)c.connect(tap);
  lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;mus=ac.createGain();mus.gain.value=.5;mus.connect(lp);lp.connect(out);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;out.gain.value=on?.8:0}
 function tone(f,t,l,g,type,to,f2){const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+l);a.gain.setValueAtTime(0.0001,t);a.gain.exponentialRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(a);a.connect(to||out);o.start(t);o.stop(t+l+.03)}
 function hit(t,l,g,f,q,to){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+l);s.connect(b);b.connect(a);a.connect(to||out);s.start(t,Math.random()*.5);s.stop(t+l+.02)}
 function play16(t,s,p){const i=s%16,bar=Math.floor(s/16)%p.ch.length,c=p.ch[bar],x=q=>q[i]=='x',w={tri:'triangle',saw:'sawtooth',sq:'square'}[p.v],sp=60/p.bpm/4;
  if(x(p.k))tone(150,t,.16,p.rim?.35:.8,'sine',mus,45);if(x(p.s))p.rim?hit(t,.04,.5,2400,6,mus):hit(t,.13,.5,1900,.7,mus);if(x(p.h))hit(t,.035,.16,8500,1,mus);
  if(x(p.bp)){let n=c[0]-24;if(p.oct&&i%4==2)n+=12;if(p.walk)n=c[(i/4)%c.length]-24;tone(hz(n),t,sp*1.8,p.v=='saw'?.2:.45,p.v=='sq'?'triangle':w,mus)}
  if(x(p.cp))c.forEach((n,j)=>tone(hz(n),t+j*.008,sp*(p.arp?14:4),.075,p.arp?'sawtooth':'triangle',mus));
  if(x(p.ld)){const r=(s*7+bar*3)%5,n=p.arp?c[i%c.length]+(i%6>2?12:0):c[r%c.length]+12;tone(hz(n),t,sp*1.5,p.arp?.055:.085,p.v=='sq'?'square':p.arp?'sawtooth':'sine',mus)}}
 function tick(){if(!track)return;const p=T[track],sp=60/p.bpm/4;if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.14){play16(next+(step%2?p.sw*sp:0),step,p);next+=sp;step++}}
 return{unlock(){init();ac?.resume?.()},get stream(){return tap?.stream},
 play(k){init();if(!ac)return;if(track!=k){track=k;step=0;next=ac.currentTime+.06}clearInterval(timer);timer=setInterval(tick,40)},
 stop(){clearInterval(timer);track=null},
 duck(d){if(ac)lp.frequency.setTargetAtTime(d?520:9000,ac.currentTime,.12),mus.gain.setTargetAtTime(d?.34:.5,ac.currentTime,.12)},
 mute(m){on=!m;if(ac)out.gain.setTargetAtTime(m?0:.8,ac.currentTime,.02)},
 fx(k){if(!ac||!on)return;const t=ac.currentTime+.01;
  if(k=='tap')tone(620,t,.05,.18,'triangle');if(k=='tick')tone(1100,t,.03,.14,'square');
  if(k=='right')[72,76,79,84].forEach((n,i)=>tone(hz(n),t+i*.07,.3,.25,'triangle'));
  if(k=='wrong')[55,51].forEach((n,i)=>tone(hz(n),t+i*.16,.34,.28,'sawtooth'));
  if(k=='round')[67,72,76,79,84,88].forEach((n,i)=>tone(hz(n),t+i*.08,.4,.22,'triangle'));
  if(k=='roll')for(let i=0;i<44;i++)hit(t+i*.042,.06,.12+i*.012,1500,.8);
  if(k=='jack')[[60,64,67],[60,64,67],[60,64,67],[65,69,72],[67,71,74],[72,76,79,84]].forEach((c,i)=>c.forEach(n=>tone(hz(n),t+[0,.14,.28,.42,.7,.98][i],i==5?1.8:.24,.16,'sawtooth')));
  if(k=='coin')tone(hz(88+Math.floor(Math.random()*4)*3),t,.12,.08,'square')}}})();
