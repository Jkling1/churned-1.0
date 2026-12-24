/* Little happy sounds. Every one is made on the phone from plain tones, so there is nothing to download, and nothing plays until she taps.
   The phone's silent switch and volume are respected. Off switch: the handbook, or the menu inside a recipe. */
const SCALE=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093];
let sndOut=null,sndAt={};
const soundOn=()=>S.prefs.sound!==false;
function sndReady(){if(!soundOn())return null;unlockAudio();if(!audioCtx)return null;if(!sndOut||sndOut.context!==audioCtx){const c=audioCtx.createDynamicsCompressor(),g=audioCtx.createGain();g.gain.value=.55;g.connect(c).connect(audioCtx.destination);sndOut=g}return audioCtx}
/* a glockenspiel note */
function ping(f,at=0,vol=.2,len=.45){const c=audioCtx,t=c.currentTime+at;[[1,1],[2.76,.22],[5.4,.07]].forEach(([m,v],i)=>{if(f*m>15000)return;const o=c.createOscillator(),g=c.createGain(),d=len/(i+1);o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*v,t+.004);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g).connect(sndOut);o.start(t);o.stop(t+d+.02)})}
/* a bubble: one tone that slides */
function pop(a,b,at=0,vol=.2,len=.09){const c=audioCtx,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Math.min(.9,vol*3),t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+len+.05);o.connect(g).connect(sndOut);o.start(t);o.stop(t+len+.07)}
/* a breath of noise: paper, whooshes, breaking glass */
let sndNoise=null;
function hiss(at,len,from,to,vol=.12,q=1.2){const c=audioCtx,t=c.currentTime+at;if(!sndNoise||sndNoise.sampleRate!==c.sampleRate){sndNoise=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=sndNoise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=sndNoise;s.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+len*.2);g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(f).connect(g).connect(sndOut);s.start(t,Math.random()*.5);s.stop(t+len+.02)}
const run=(notes,gap,vol,len,at=0)=>notes.forEach((n,i)=>ping(n,at+i*gap,vol,len));
const SOUNDS={
 tap:()=>pop(430,720,0,.16,.05),
 open:()=>{pop(430,720,0,.14,.05);pop(620,1040,.07,.12,.05)},
 back:()=>pop(680,400,0,.15,.07),
 check:n=>{const f=SCALE[Math.min(SCALE.length-1,n||0)];pop(f/2,f,0,.1,.04);ping(f,.02,.34,.45)},
 uncheck:()=>pop(560,330,0,.14,.08),
 done:()=>run([783.99,1046.5,1318.51],.085,.2,.6),
 next:()=>{hiss(0,.2,700,2600,.05);pop(480,860,.03,.13,.07)},
 ready:()=>{run([523.25,659.25,783.99,1046.5,1318.51],.07,.18,.6);SOUNDS.sprinkle(10,.3)},
 /* sprinkles landing in a dish */
 sprinkle:(n=18,at=0)=>{for(let i=0;i<n;i++){const t=at+Math.pow(Math.random(),1.4)*.9;ping(1900+Math.random()*2600,t,.07+Math.random()*.11,.08+Math.random()*.1)}for(let i=0;i<5;i++)hiss(at+i*.11+Math.random()*.05,.06,5200,7600,.09,2.5)},
 yay:()=>{run([523.25,659.25,783.99,1046.5],.09,.2,.5);[1046.5,1318.51,1567.98].forEach(f=>ping(f,.4,.17,1.3));pop(300,900,.36,.12,.16);SOUNDS.sprinkle(22,.45)},
 /* the bell on the shop door */
 bell:()=>{for(const at of [0,.17]){ping(2093,at,.17,1.1);ping(2637,at+.012,.1,.9)}},
 unwrap:()=>{for(let i=0;i<5;i++)hiss(i*.075+Math.random()*.02,.09,1500+i*500,4200+i*400,.09,.8);run([523.25,659.25,783.99,1046.5,1318.51,1567.98],.075,.16,.7,.36)},
 stamp:()=>{pop(190,70,0,.42,.13);hiss(0,.07,900,400,.1);run([1046.5,1567.98],.09,.15,.7,.24)},
 plop:n=>{pop(280+(n||0)*46,620+(n||0)*80,0,.2,.1);pop(500+(n||0)*60,900+(n||0)*90,.09,.08,.05)},
 tink:n=>{ping(2350+(n||0)*330,0,.45,.2);hiss(0,.035,5000,7000,.07,2)},
 smash:()=>{hiss(0,.16,4200,7800,.16,.7);for(let i=0;i<9;i++)ping(2300+Math.random()*3200,.01+Math.random()*.32,.07,.16);run([1046.5,1318.51,1567.98],.08,.15,.7,.36)},
 /* the wheel slows down as it goes round */
 wheel:()=>{let t=0,g=.045;while(t<1.95){pop(900,640,t,.075,.02);t+=g;g*=1.105}},
 hop:n=>pop(330+(n%5)*38,640+(n%5)*60,0,.13,.09),
 coin:()=>{ping(1318.51,0,.22,.12);ping(1760,.075,.25,.5)},
 heart:()=>{pop(420,800,0,.16,.08);ping(1318.51,.09,.14,.5)},
 right:()=>run([1046.5,1567.98],.1,.19,.7)};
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
