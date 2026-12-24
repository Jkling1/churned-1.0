/* Little happy sounds. Scoops, plops, lids, crunches and swishes, all made on the phone, so there is nothing to download, and nothing plays until she taps.
   The phone's silent switch and volume are respected. Off switch: the handbook, or the menu inside a recipe. */
let sndOut=null,sndAt={};
const soundOn=()=>S.prefs.sound!==false;
function sndReady(){if(!soundOn())return null;unlockAudio();if(!audioCtx)return null;if(!sndOut||sndOut.context!==audioCtx){const c=audioCtx.createDynamicsCompressor(),g=audioCtx.createGain();g.gain.value=.55;g.connect(c).connect(audioCtx.destination);sndOut=g}return audioCtx}
/* a small ring, for spoons and the shop bell */
function ping(f,at=0,vol=.2,len=.45){const c=audioCtx,t=c.currentTime+at;[[1,1],[2.76,.22],[5.4,.07]].forEach(([m,v],i)=>{if(f*m>15000)return;const o=c.createOscillator(),g=c.createGain(),d=len/(i+1);o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*v,t+.004);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g).connect(sndOut);o.start(t);o.stop(t+d+.02)})}
/* a bubble: one tone that slides */
function pop(a,b,at=0,vol=.2,len=.09){const c=audioCtx,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Math.min(.9,vol*3),t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+len+.05);o.connect(g).connect(sndOut);o.start(t);o.stop(t+len+.07)}
/* a breath of noise: paper, whooshes, breaking glass */
let sndNoise=null;
function hiss(at,len,from,to,vol=.12,q=1.2){const c=audioCtx,t=c.currentTime+at;if(!sndNoise||sndNoise.sampleRate!==c.sampleRate){sndNoise=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=sndNoise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=sndNoise;s.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+len*.2);g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(f).connect(g).connect(sndOut);s.start(t,Math.random()*.5);s.stop(t+len+.02)}
const near1=(x,by=.07)=>x*(1-by+Math.random()*by*2);
/* a scoop dragged through frozen ice cream: a low, grainy scrape that rises as the ball rolls up */
function scrape(at=0,len=.3,vol=.3){hiss(at,len,near1(420),near1(1250),vol,.9);for(let i=0;i<7;i++)hiss(at+len*(.1+i*.12)+Math.random()*.015,.035,near1(900,.2),near1(1700,.2),vol*.55,1.6)}
/* the ball landing: a soft thud under a plop */
function drop(at=0,k=1,vol=.2){pop(150*k,72*k,at,vol*1.1,.1);pop(near1(290*k),near1(640*k),at+.015,vol,.1)}
/* the lid coming off a pint */
function lid(at=0){hiss(at,.05,700,2200,.1,1);pop(near1(230),near1(820),at+.03,.2,.055)}
/* biting into a waffle cone */
function crunch(at=0,n=6,vol=.34){for(let i=0;i<n;i++)hiss(at+i*.034+Math.random()*.018,.028+Math.random()*.02,near1(2300,.35),near1(1300,.3),vol*(.65+Math.random()*.35),.8)}
/* whipped cream from the can */
function pssht(at=0,len=.42,vol=.1){hiss(at,len,5200,3400,vol,.6);hiss(at+.03,len*.85,2600,2100,vol*.5,.7)}
/* the paddle going round in a thick batch */
function swish(at=0,vol=.13,len=.2){hiss(at,len,near1(260),near1(620),vol*1.7,.8);pop(near1(120),near1(150),at,vol*.35,len*.7)}
/* a spoon against a dish: short and dull, not a bell */
function spoon(at=0,f=1850,vol=.26){ping(near1(f,.03),at,vol,.11);ping(f*1.52,at,vol*.35,.06);hiss(at,.018,3200,4200,vol*.4,1.5)}
/* somebody whistling while they work */
function whistle(a,b,at=0,len=.2,vol=.09){const c=audioCtx,t=c.currentTime+at,o=c.createOscillator(),v=c.createOscillator(),d=c.createGain(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len*.75);v.frequency.value=6.5;d.gain.setValueAtTime(0,t);d.gain.linearRampToValueAtTime(b*.012,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.035);g.gain.setValueAtTime(vol,t+len*.7);g.gain.exponentialRampToValueAtTime(.0004,t+len);v.connect(d).connect(o.frequency);o.connect(g).connect(sndOut);for(const x of [o,v]){x.start(t);x.stop(t+len+.02)}hiss(at,len,b*.95,b*1.05,vol*.18,6)}
const SOUNDS={
 tap:()=>pop(near1(430),near1(720),0,.16,.05),
 open:()=>lid(),
 back:()=>pop(680,400,0,.15,.07),
 /* each ingredient lands in the bowl, a little higher as the bowl fills */
 check:n=>{const k=1+Math.min(12,n||0)*.075;drop(0,k,.2);pop(520*k,860*k,.09,.07,.045)},
 uncheck:()=>pop(560,330,0,.14,.08),
 /* one good scoop, into the dish */
 done:()=>{scrape(0,.27,.17);drop(.29,1.05,.14)},
 next:()=>{swish(0,.12,.17);swish(.15,.09,.15);pop(480,860,.25,.12,.06)},
 /* everything is on the counter: lid off, two taps of the spoon */
 ready:()=>{lid();spoon(.2);spoon(.33,2050);SOUNDS.sprinkle(8,.45)},
 /* sprinkles rattling into a dish: little dry ticks */
 sprinkle:(n=18,at=0)=>{for(let i=0;i<n;i++){const t=at+Math.pow(Math.random(),1.4)*.8;hiss(t,.014+Math.random()*.012,near1(5200,.3),near1(4200,.3),.26+Math.random()*.16,2.2);if(i%2)ping(near1(2500,.3),t,.035+Math.random()*.03,.03)}},
 /* the whole sundae: scoop, scoop, whipped cream, sprinkles, the cherry, and somebody happy about it */
 yay:()=>{scrape(0,.23,.16);drop(.23,1,.13);scrape(.42,.23,.16);drop(.65,1.2,.13);pssht(.86,.42);SOUNDS.sprinkle(20,1.2);pop(360,1050,1.86,.22,.1);whistle(980,1480,2.08,.2);whistle(1480,1240,2.31,.34)},
 /* the bell on the shop door, one small jingle */
 bell:()=>{ping(1760,0,.13,.5);ping(1760*1.34,.035,.05,.35);ping(1660,.13,.09,.45);pop(220,120,.02,.1,.06)},
 unwrap:()=>{for(let i=0;i<6;i++)hiss(i*.075+Math.random()*.02,.09,1500+i*420,4000+i*350,.09,.8);lid(.52);whistle(880,1320,.72,.18);whistle(1320,1760,.93,.26)},
 stamp:()=>{pop(190,70,0,.42,.13);hiss(0,.07,900,400,.1);pop(300,520,.16,.1,.07)},
 plop:n=>{pop(280+(n||0)*46,620+(n||0)*80,0,.2,.1);pop(500+(n||0)*60,900+(n||0)*90,.09,.08,.05)},
 /* the spoon on the sugar top, then through it */
 tink:n=>{spoon(0,2150+(n||0)*260,.34);crunch(.03,2+(n||0),.26)},
 smash:()=>{spoon(0,2300,.2);crunch(.01,11,.4);for(let i=0;i<7;i++)ping(2600+Math.random()*2600,.03+Math.random()*.3,.05,.07);scrape(.46,.2,.14);drop(.68,.95,.13)},
 /* the crank on an old churn, slowing down as it goes round */
 wheel:()=>{let t=0,g=.09;while(t<1.9){swish(t,.1,Math.min(.24,g*1.3));pop(320,240,t,.05,.03);t+=g;g*=1.13}},
 hop:n=>pop(330+(n%5)*38,640+(n%5)*60,0,.13,.09),
 /* a coin in the tip jar */
 coin:()=>{ping(2480,0,.13,.09);ping(1980,.07,.1,.1);pop(240,170,.08,.12,.05)},
 /* two soft blobs, like a heartbeat */
 heart:()=>{pop(300,520,0,.1,.07);pop(380,720,.12,.12,.08)},
 right:()=>{pop(420,760,0,.16,.06);whistle(1180,1580,.09,.2,.08)},
 crunch:()=>crunch()};
/* A tap she can feel. Android phones have a vibration motor web pages may use. Some versions of iOS give the same little tick when a
   system switch flips, so a hidden one is flipped; where Apple doesn't allow that, nothing happens and she still hears the sound. */
const BUZZ={tap:8,check:10,uncheck:8,done:[10,45,14],ready:[10,40,10,40,18],yay:[12,45,12,45,26],stamp:32,smash:[18,25,10,20,8],tink:10,unwrap:[8,30,8,30,16],bell:[10,120,10],plop:10,heart:12,right:[8,50,12],next:8};
let hapSw=null;
function buzz(k){const b=BUZZ[k];if(!b)return;try{if(navigator.vibrate){navigator.vibrate(b);return}
 if(typeof HTMLInputElement==='undefined'||!('switch' in HTMLInputElement.prototype))return;
 if(!hapSw){hapSw=document.createElement('label');hapSw.setAttribute('aria-hidden','true');hapSw.style.display='none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;hapSw.appendChild(i);document.head.appendChild(hapSw)}hapSw.click()}catch(e){}}
/* Never over a voice. The same sound can't stack on itself. */
function snd(k,n){try{if(!soundOn()||!SOUNDS[k]||reading()||B.s!=='off')return;const now=Date.now();if(now-(sndAt[k]||0)<45)return;sndAt[k]=now;buzz(k);const c=sndReady();if(!c)return;
 if(c.state==='running')SOUNDS[k](n);else c.resume?.().then(()=>{if(Date.now()-now<400)SOUNDS[k](n)}).catch(()=>{})}catch(e){}}
/* Everything that can be tapped makes at least a small pop. These ones have a sound of their own, or talk. */
const OWN_SOUND=/^(do|tex|next|quick-back|quick-complete|crack|crackall|flip|cherry|quality|official|readstep|readmethod|hello|bella\w*|g:(spin|cut|ok|take|drive))$/;
document.addEventListener('click',e=>{const t=e.target.closest?.('button,a[href],summary,[data-act]');if(!t||t.id==='present'||t.id==='gift-splash'||t.disabled||hapSw?.contains(t))return;const a=t.dataset.act||'';if(OWN_SOUND.test(a))return;
 if(a==='fav')snd(t.getAttribute('aria-pressed')==='true'?'uncheck':'heart');else if(a==='star')snd('check',+t.dataset.v+1);else if(/^(back|close|exitcook|g:exit)$/.test(a))snd('back');else if(/^(gift|begin|cook|finishcook|quick-home|savebatch|g:go|g:in|g:start)$/.test(a)||t.classList.contains('doorc'))snd('open');else snd('tap')},true);
document.addEventListener('change',e=>{const t=e.target;if(t.type!=='checkbox'||hapSw?.contains(t)||t.dataset.chk||t.dataset.pref==='sound')return;snd(t.checked?'check':'uncheck',3)},true);
