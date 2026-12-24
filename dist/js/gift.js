/* The gift. Six pages, each one color, each with one thing to do.
   1 unwrap, 2 open the shop, 3 sign the certificate, 4 congratulations, 5 philosophy, 6 Batch No. 001 */
const GIFT_BG=['#A2DAFD','#FDF2DE','#A2DAFD','#FFC4D7','#FDF2DE','#89CFF1','#FCEBC0'];
const GIFT_PAGES=6;
const giftPage=h=>{const m=/^gift-([1-6])$/.exec(h||'');return m?+m[1]:h==='gift'?Math.min(GIFT_PAGES,Math.max(1,S.gift.page||1)):0};

/* The brand opening: letters hop in, the cone twirls down between the r and the n, then the cherry and sprinkles. */
const introSVG=()=>`<svg class="intro" viewBox="-20 -84 732 404" aria-hidden="true"><g transform="translate(0 173)" fill="var(--choc)" fill-rule="evenodd">${LETTERS.map((d,i)=>`<path class="lt" style="--i:${i}" d="${d}"/>`).join('')}</g>
 <g transform="translate(277.300 0) scale(.5)"><g class="fly"><path d="${CONE}" fill="var(--waffle)"/><path d="${SCOOP}" fill="var(--pink)"/><path d="${SHINE}" fill="#fff"/></g><g transform="translate(138 -6)"><g class="chy">${CHERRY}</g></g></g>
 <g class="spk">${[[250,18,-40,0],[226,74,20,1],[262,128,62,3],[442,14,42,2],[470,70,-22,4],[436,126,-62,3],[300,-34,-14,2],[394,-36,24,1]].map(([x,y,a,c],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect style="--i:${i}" x="-15" y="-5.500" width="30" height="11" rx="5.500" fill="${SPR[c]}"/></g>`).join('')}</g></svg>`;

const GIFTBOX=`<svg class="gbox" viewBox="0 -20 320 306" aria-hidden="true" focusable="false">
 <ellipse cx="162" cy="272" rx="126" ry="11" fill="#562302" opacity=".12"/>
 <g class="g-glow" stroke-width="13" stroke-linecap="round">${[-72,-47,-22,22,47,72].map((a,i)=>`<path d="M160 -8V-46" stroke="${['#FD7EAA','#EBAD67','#8CCDF5','#8CCDF5','#EBAD67','#FD7EAA'][i]}" transform="rotate(${a} 160 124)"/>`).join('')}</g>
 <g transform="translate(125 134) scale(.255)"><g class="g-rise"><path d="${CONE}" fill="#EBAD67"/><path d="${SCOOP}" fill="#FD7EAA"/><path d="${SHINE}" fill="#fff"/><g transform="translate(138 -6)">${CHERRY}</g></g></g>
 <path d="M52 124H268V254a16 16 0 0 1-16 16H68a16 16 0 0 1-16-16z" fill="#8CCDF5"/><path d="M268 124V254a16 16 0 0 1-16 16H226C240 226 244 170 240 124z" fill="#6FB8E4"/>
 <g class="g-band"><rect x="138" y="124" width="44" height="146" fill="#FD7EAA"/><path d="M182 124v146h-14V124z" fill="#EE5C90"/></g>
 <g class="g-lid"><path d="M38 90H282a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12z" fill="#B9E3FD"/><path d="M282 90a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H248c8-14 8-34 0-48z" fill="#8CCDF5"/><rect class="g-band" x="138" y="90" width="44" height="48" fill="#FD7EAA"/><path class="g-band" d="M182 90v48h-14V90z" fill="#EE5C90"/><path d="M42 102h52" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
 <g class="g-tag"><path d="M170 96C186 118 200 128 214 138" fill="none" stroke="#562302" stroke-width="2.500"/><g transform="translate(236 164) rotate(9)"><path d="M-34-19H40a12 12 0 0 1 12 12V7a12 12 0 0 1-12 12h-74L-48 0z" fill="#FDF2DE"/><circle cx="-34" cy="0" r="3.500" fill="#562302"/><text x="11" y="6" text-anchor="middle" font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="17" fill="#562302">For Mom</text></g></g>
 <path class="g-pull" d="" fill="none" stroke="#FD7EAA" stroke-width="15" stroke-linecap="round"/>
 <g class="g-bow"><g class="g-tails"><path d="M156 90C142 112 122 126 100 132l16 9 3 18c20-14 38-38 47-64z" fill="#EE5C90"/><path d="M164 90C178 112 198 126 220 132l-16 9-3 18C181 145 163 121 154 95z" fill="#EE5C90"/></g>
 <g class="g-loop l"><path d="M160 92C140 40 70 16 58 48 48 80 106 102 160 94Z" fill="#FD7EAA"/><path d="M150 86C132 58 90 42 82 56 76 72 112 88 150 89Z" fill="#D9457D"/></g><g class="g-loop r"><path d="M160 92C180 40 250 16 262 48 272 80 214 102 160 94Z" fill="#FD7EAA"/><path d="M170 86C188 58 230 42 238 56 244 72 208 88 170 89Z" fill="#D9457D"/></g>
 <rect class="g-knot" x="143" y="74" width="34" height="32" rx="12" fill="#FFA0C2"/></g></svg>`;

const SEAL=(()=>{const n=18,r=62,R2=70;let d='';for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+.5)/n*6.28318,c=(i+1)/n*6.28318;if(!i)d+=`M${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;d+=`Q${(R2*1.09*Math.cos(b)).toFixed(1)} ${(R2*1.09*Math.sin(b)).toFixed(1)} ${(r*Math.cos(c)).toFixed(1)} ${(r*Math.sin(c)).toFixed(1)}`}
 return `<svg class="seal" viewBox="-76 -76 152 152" aria-hidden="true"><path d="${d}Z" fill="#D01A56"/><circle r="51" fill="none" stroke="#FFC4D7" stroke-width="2.500"/><g transform="translate(-19 -38) scale(.138)"><path d="${CONE}" fill="#FDF2DE"/><path d="${SCOOP}" fill="#FFA0C2"/><path d="${SHINE}" fill="#fff"/></g><text y="37" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="19" fill="#fff">No. 001</text></svg>`})();
const sigPath=s=>(s?.s||[]).map(a=>{let d=`M${a[0]} ${a[1]}`;if(a.length<4)return d+`l.1 .1`;for(let i=2;i<a.length-2;i+=2){d+=`Q${a[i]} ${a[i+1]} ${((a[i]+a[i+2])/2).toFixed(1)} ${((a[i+1]+a[i+3])/2).toFixed(1)}`}return d+`L${a[a.length-2]} ${a[a.length-1]}`}).join('');
const sigSVG=()=>S.sig?.s?.length?`<svg class="sig" viewBox="0 0 300 90" role="img" aria-label="Mom’s signature"><path d="${sigPath(S.sig)}" fill="none" stroke="#562302" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`:'';

/* Sprinkles and rays placed where they sit on Jordan's Congratulations card. */
const CONGRATS=`<svg class="cg-art" viewBox="60 150 1000 320" aria-hidden="true">${[[197,247,-48,0],[352,210,38,2],[490,243,-30,1],[638,219,38,0],[811,208,-38,1],[919,267,-20,0],[356,308,36,3],[743,311,-55,3],[119,357,18,1],[247,397,-50,0],[842,388,38,0],[995,359,-55,2],[957,453,27,1]].map(([x,y,a,c],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect class="cg-s" style="--i:${i}" x="-27" y="-9.500" width="54" height="19" rx="9.500" fill="${['#FD6598','#FDF2DE','#6FC1F2','#562302'][c]}"/></g>`).join('')}
 <g class="cg-r" fill="#FDF2DE"><path d="M544 341a18 18 0 0 1 36 0l-9 80a9 9 0 0 1-18 0z"/><path d="M544 341a18 18 0 0 1 36 0l-9 80a9 9 0 0 1-18 0z" transform="rotate(-45 562 494)"/><path d="M544 341a18 18 0 0 1 36 0l-9 80a9 9 0 0 1-18 0z" transform="rotate(45 562 494)"/></g></svg>`;

const QUALITY=[['cream','Cream'],['milk','Milk'],['sugar','Sugar'],['yolks','Eggs'],['bean','Vanilla']];
const giftDots=n=>`<div class="gdots" role="img" aria-label="Page ${n} of ${GIFT_PAGES}">${Array.from({length:GIFT_PAGES},(_,i)=>`<i class="${i+1===n?'on':i+1<n?'was':''}"></i>`).join('')}</div>`;

const GIFT={
 1:()=>`<section class="gp g1">${giftDots(1)}<div class="snow" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i class="${i%2?'r':''}" style="--x:${[-5,2,5,-6,-1,6,8,-2,1,4,-7,7,3,-4][i]}px;--d:${(i*1.700)%9}s;--t:${9+(i%5)*1.300}s;--c:${['#FD7EAA','#A2DAFD','#EBAD67','#D01A56','#562302'][i%5]}"></i>`).join('')}</div>
  <div class="g-text"><h1 class="g-h" tabindex="-1">Merry<br><span class="slant">Christmas,</span><br>Mom!</h1><p class="g-copy">I made you something, and I’m so excited for you to finally see it. I put a lot of thought into this, and I hope you have as much fun with it as I had making it for you.</p>${EXTRAS.hello?`<button class="btn line sm" data-act="hello">${icon('voice',21)}<span>Listen to Jordan</span></button>`:''}</div>
  <button class="present" id="present" aria-label="Unwrap your gift" aria-describedby="present-hint">${GIFTBOX}</button><p class="g-hint" id="present-hint">Swipe the ribbon or tap the box.</p></section>`,
 2:()=>`<section class="gp g2">${giftDots(2)}<div class="g-text"><h1 class="g-h" tabindex="-1">Welcome to<br><span class="slant">Churned.</span></h1><p class="g-copy">I made you your own little creamery.</p></div>
  <div class="shopf" id="shopf"><img src="${pic('storefront')}" width="1280" height="960" alt="The Churned storefront: a curved powder-blue creamery with a pink striped awning and glass doors."><div class="dusk"></div><div class="awning"></div>
   <button class="sign" data-act="flip" aria-label="Flip the sign to open"><span class="str" aria-hidden="true"></span><span class="card3"><span class="f a">Closed</span><span class="f b">Open</span></span></button></div>
  <div class="g-foot"><p class="g-hint" id="flip-hint">Flip the sign to open up.</p><button class="btn wide" data-act="gift" data-n="3" id="meet" hidden>Meet the owner</button></div></section>`,
 3:()=>`<section class="gp g3">${giftDots(3)}${certCard(true)}<div class="g-foot"><button class="btn wide" data-act="official" id="official">${S.sig?'Make it official':'I’ll sign it later'}</button></div></section>`,
 4:()=>`<section class="gp g4">${giftDots(4)}<div class="cg">${CONGRATS}<h1 class="g-h" tabindex="-1">Congratulations, Mom!</h1><p class="g-copy strong">You’re officially the Founding Owner and Executive Ice Cream Maker of Churned.</p><p class="g-copy">Get creative, experiment with new flavors, and make something delicious.</p><span class="bar" aria-hidden="true"></span><p class="cg-d">Create something special. The possibilities are endless.</p><p class="cg-d">Love, Jordan.</p>
  <button class="btn wide" data-act="gift" data-n="5">Let’s get churning!</button><button class="link" data-act="letter">${icon('letter',22)} There’s a letter, too</button></div></section>`,
 5:()=>`<section class="gp g5">${giftDots(5)}<h1 class="p1" tabindex="-1">Our<br><span class="slant">Philosophy.</span></h1><span class="bar" aria-hidden="true"></span><h2 class="p2">Quality in.</h2>
  <div class="qin" id="qin"><div class="qs">${QUALITY.map(([k,l])=>`<button class="q" data-act="quality" data-k="${k}" aria-label="Add ${l.toLowerCase()}"><svg viewBox="-46 -118 92 124" aria-hidden="true">${k==='bean'?`<g transform="translate(6 -22) scale(1.120)">${ITEM.bean}</g>`:ITEM[k]}</svg><span>${l}</span></button>`).join('')}</div>
   <div class="qb"><div class="qscoop">${scoop({id:'vanilla'})}<svg class="qch" viewBox="-50 -100 100 140" aria-hidden="true">${CHERRY}</svg></div><svg class="qbowl" viewBox="66 60 228 146" aria-hidden="true">${bowl(`<g class="lq qlq"><path d="M60 0c20-7 40 7 60 0s40-7 60 0 40 7 60 0 40-7 60 0V130H60z" fill="#FCEBC0"/></g>`)}</svg></div><p class="g-hint" id="q-hint" role="status">Tap what goes in.</p></div>
  <h2 class="p2 out"><span class="slant">Extraordinary out.</span></h2><span class="bar" aria-hidden="true"></span><p class="pill">Our mission</p><p class="mission">To turn the finest ingredients into extraordinary homemade ice cream, celebrating craftsmanship, creativity, and the joy of sharing something made with love.</p>
  <div class="g-foot"><button class="btn wide" data-act="gift" data-n="6">The first scoop</button></div></section>`,
 6:()=>`<section class="gp g6"><div class="g6-pic"><img src="${pic('pint')}" width="1000" height="1250" alt="A powder-blue Churned pint with a big scoop of vanilla bean ice cream on a marble board.">${giftDots(6)}</div>
  <div class="g6-in"><p class="stampline">Batch No. 001</p><h1 class="g-h" tabindex="-1">Madagascar Vanilla Bean</h1><p class="g-say"><span class="slant">Simply extraordinary.</span></p><p class="g-copy">Let’s make your first batch, one step at a time.</p>
  <ol class="when"><li><b>Cook</b>today</li><li><b>Chill</b>4–12 hours</li><li><b>Churn</b>20–30 min</li><li><b>Freeze</b>4–6 hours</li></ol>
  <button class="btn wide" data-act="begin">Start making</button></div></section>`
};
function certCard(live){return `<div class="cert"><div class="cert-in">${logo({cls:'cert-logo'})}<h1 class="cert-t" ${live?'tabindex="-1"':''}>Certificate of Founding Ownership</h1><p>This certifies that</p><p class="cert-who">Mom</p><p>is officially recognized as the <b>Founding Owner and Executive Ice Cream Maker</b> of Churned.</p>
 <div class="cert-sign">${live?`<div class="pad"><canvas id="pad" width="600" height="180" aria-label="Sign here with your finger" role="img"></canvas><span class="pad-hint" ${S.sig?'hidden':''}>Sign here with your finger</span><button class="pad-x" data-act="unsign" ${S.sig?'':'hidden'}>Start over</button></div>`:`<div class="pad still">${sigSVG()}</div>`}<div class="cert-l"><span>Owner</span><span>Presented with love by<br>Jordan Kling</span></div></div>
 <p class="cert-f">Established December 25, 2026<br>Founding Certificate No. 001 of 001</p></div><div class="seal-w ${live&&!S.gift.sealed?'':'set'}">${SEAL}</div></div>`}

/* Color floods the screen from wherever she tapped. */
function flood(el,color,cb){if(REDUCED()||!document.body.animate){cb();return}
 const b=el?.getBoundingClientRect?.(),x=b?b.left+b.width/2:innerWidth/2,y=b?b.top+b.height/2:innerHeight/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))*1.04;
 const d=document.createElement('div');d.className='flood';d.style.cssText=`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;background:${color}`;document.body.appendChild(d);
 let done=false;const fin=()=>{if(done)return;done=true;cb();const a=d.animate([{opacity:1},{opacity:0}],{duration:200,delay:40,fill:'forwards'});a.onfinish=()=>d.remove();setTimeout(()=>d.remove(),600)};
 const a=d.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:480,easing:'cubic-bezier(.55,0,.25,1)',fill:'forwards'});a.onfinish=fin;setTimeout(fin,720)}
function goGift(n,el){flood(el,GIFT_BG[n],()=>{go('gift-'+n)})}

function giftView(n){return {full:true,bg:GIFT_BG[n],html:GIFT[n](),after:()=>mountGift(n)}}
let splashSeen=false;
function splashView(){return {full:true,bg:GIFT_BG[0],html:`<button class="gp splash" id="gift-splash" aria-label="Churned. Tap to unwrap sooner.">${introSVG()}</button>`,after:()=>{
 const el=$('#gift-splash');let t;const on=()=>{if(splashSeen)return;splashSeen=true;clearTimeout(t);goGift(giftPage('gift'),el)};el.addEventListener('click',on,{once:true});t=setTimeout(on,REDUCED()?1200:3600)}}}

function mountGift(n){S.gift.page=n;save();
 if(n===1)mountPresent();if(n===3)mountPad();
 if(n===4&&!mountGift.cheered){mountGift.cheered=true;setTimeout(()=>{snd('yay');sprinkle(innerWidth*.5,innerHeight*.2,110,{power:15,spread:3.400,width:innerWidth*.6})},260)}
 const h=$('.gp h1');if(h)h.focus({preventScroll:true})}

/* Unwrapping: the ribbon follows her finger; a tap or the keyboard works too. */
const PULL=32;
function mountPresent(){const p=$('#present'),svg=$('.gbox',p);let drag=null,opening=false;
 const pt=e=>{const m=svg.getScreenCTM?.();if(!m)return {x:160,y:90};return {x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
 const relax=()=>{p.classList.remove('dragging');p.style.removeProperty('--pull');$('.g-pull',p).setAttribute('d','')};
 const unwrap=()=>{if(opening)return;opening=true;relax();p.classList.add('opening');helloStop();snd('unwrap');
  if(!REDUCED())setTimeout(()=>sprinkleFrom(p,90,{power:14,spread:2.600}),300);
  setTimeout(()=>{if(giftPage(route())===1)goGift(2,p)},REDUCED()?0:1500)};
 p.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||opening)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
 p.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId||opening)return;const d=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);if(d<6)return;try{p.setPointerCapture(e.pointerId)}catch(x){}
  p.classList.add('dragging');p.style.setProperty('--pull',Math.min(1,d/130).toFixed(3));const a=pt(e);$('.g-pull',p).setAttribute('d',`M160 92Q${((160+a.x)/2).toFixed(1)} ${((92+a.y)/2+16).toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`)});
 const end=(e,cancel)=>{if(!drag||drag.id!==e.pointerId)return;const d=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);drag=null;if(!cancel&&d>=PULL)unwrap();else relax()};
 p.addEventListener('pointerup',e=>end(e));p.addEventListener('pointercancel',e=>end(e,true));p.addEventListener('lostpointercapture',e=>end(e,true));
 p.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();unwrap()})}

function flipSign(b){const f=$('#shopf');if(!f||f.dataset.open)return;f.dataset.open='1';b.setAttribute('aria-label','Open');snd('bell');
 $('#flip-hint').textContent='You’re open for business.';setTimeout(()=>sprinkleFrom(b,50,{power:10,spread:3}),420);
 setTimeout(()=>{const m=$('#meet');if(!m)return;m.hidden=false;m.classList.add('arrive')},REDUCED()?0:1500)}

/* Signature: strokes kept as numbers in a 300 x 90 box, so they stay sharp and tiny. */
let padStrokes=null;
function mountPad(){const c=$('#pad');if(!c)return;const g=c.getContext('2d');padStrokes=S.sig?.s?JSON.parse(JSON.stringify(S.sig.s)):[];
 const draw=()=>{g.clearRect(0,0,600,180);g.save();g.scale(2,2);g.lineWidth=3.200;g.lineCap=g.lineJoin='round';g.strokeStyle='#562302';g.stroke(new Path2D(sigPath({s:padStrokes})));g.restore()};
 const ui=()=>{const has=padStrokes.length>0;$('.pad-hint').hidden=has;$('.pad-x').hidden=!has;$('#official').textContent=has?'Make it official':'I’ll sign it later'};
 const at=e=>{const b=c.getBoundingClientRect();return [+(Math.max(0,Math.min(1,(e.clientX-b.left)/b.width))*300).toFixed(1),+(Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))*90).toFixed(1)]};let id=null;
 c.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;e.preventDefault();id=e.pointerId;try{c.setPointerCapture(id)}catch(x){}padStrokes.push(at(e));$('.pad-hint').hidden=true;draw()});
 c.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const s=padStrokes[padStrokes.length-1],[x,y]=at(e);if(Math.hypot(x-s[s.length-2],y-s[s.length-1])<1.400||s.length>900)return;s.push(x,y);draw()});
 const up=e=>{if(e.pointerId!==id)return;id=null;S.sig={s:padStrokes.slice(0,60)};save();ui()};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 padStrokes.redraw=()=>{draw();ui()};draw();ui()}
function unsign(){S.sig=null;save();if(padStrokes){padStrokes.length=0;padStrokes.redraw()}}
function makeOfficial(b){if(!S.sig){snd('open');goGift(4,b);return}
 if(S.gift.sealed){goGift(4,b);return}
 S.gift.sealed=true;save();b.disabled=true;snd('stamp');const w=$('.seal-w');w.classList.add('set','stamp');setTimeout(()=>goGift(4,w),REDUCED()?0:1150)}

function addQuality(b){if(b.dataset.in)return;b.dataset.in='1';const q=$('#qin'),n=$$('.q[data-in]',q).length,bw=$('.qbowl',q).getBoundingClientRect(),r=b.getBoundingClientRect();
 b.style.setProperty('--dx',(bw.left+bw.width/2-r.left-r.width/2)+'px');b.style.setProperty('--dy',(bw.top+bw.height*.3-r.top-r.height/2)+'px');b.setAttribute('aria-pressed','true');
 q.style.setProperty('--n',n);q.classList.remove('bump');void q.offsetWidth;q.classList.add('bump');
 const left=QUALITY.length-n;snd('plop',n);$('#q-hint').textContent=left?`${SMALLWORDS(left)[0].toUpperCase()+SMALLWORDS(left).slice(1)} to go.`:'That’s it. That’s the whole secret.';
 if(!left)setTimeout(()=>{q.classList.add('done');setTimeout(()=>sprinkleFrom($('.qscoop'),60,{power:10,spread:2.800}),380)},520)}

/* Jordan's recorded hello plays only when tapped, and only if the recording is in the build. */
let helloA=null;
function helloStop(){if(helloA){helloA.pause();helloA=null}const s=$('[data-act=hello] span');if(s)s.textContent='Listen to Jordan'}
function hello(b){if(helloA){helloStop();return}const a=helloA=new Audio('christmas/audio/christmas-welcome.mp3');const s=$('span',b);a.onended=helloStop;a.onerror=()=>{helloStop();toast('Audio couldn’t play. You can still unwrap your gift.')};a.play().then(()=>{if(helloA===a)s.textContent='Stop'}).catch(()=>a.onerror())}

const LETTER=`<p class="t2" style="font-family:var(--fd);font-weight:600;margin-bottom:6px;line-height:1.05">Welcome to Churned.</p><p style="font:600 20px/1.35 var(--fd)">Your kitchen.<br>Your creamery.<br>Endless possibilities.</p>
<p>Congratulations, Mom! You’re officially the proud owner of your very own creamery.</p><p>No investors. No employees. No business plan. Just a freezer, a little imagination, and an uncompromising appreciation for really good ice cream.</p>
<p>This Christmas, I wanted to give you something a little different. Something that wasn’t simply a gift to unwrap, but an experience to explore, enjoy, and make your own.</p><p>And so, Churned was born.</p>
<p>Built around a simple philosophy — quality in, extraordinary out — Churned is a celebration of premium ingredients, timeless flavors, culinary creativity, and the joy of making something exceptional from scratch.</p>
<p>From timeless classics to imaginative new creations, every collection invites you to discover just how extraordinary homemade ice cream can be.</p>
<p>Follow the recipes. Experiment with ingredients. Invent your own flavors. Create something nobody has tasted before.</p><p>There are no rules about where this has to go.</p>
<p>Perhaps it’s a Sunday afternoon hobby. Perhaps it’s the beginning of a new family tradition. Perhaps you’ll become the neighborhood’s most sought-after ice cream maker.</p>
<p>The possibilities are yours.</p><p>Most importantly, have fun with it.</p><p>Merry Christmas, Mom.</p><p><i>Made with love, especially for you.</i></p><p style="font:600 25px/1.2 var(--fd)">Love,<br>Jordan</p>`;
