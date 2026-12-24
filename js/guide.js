/* Guided cooking. The vanilla script below breaks v34's own instructions into things to tap;
   every quantity still comes from the recipe record, so scaling carries through. */
function cookSteps(r){return [{t:'Mise en place',prep:true}].concat(r.steps||[]).concat([{t:'Enjoy.',enjoy:true}])}
const VANILLA={
 'Prepare the vanilla':{t:'Split the vanilla',scene:'split',acts:['Split {bean} vanilla beans lengthwise.','Scrape out the seeds with the back of a knife.','Save the pods. They go in too.']},
 'Warm the dairy':{t:'Warm the cream & milk',scene:'warm',acts:['Pour {cream} heavy cream into a medium saucepan.','Pour in {milk} whole milk.','Add the vanilla seeds and pods.','Heat gently until steaming, not boiling.'],temp:'150–160'},
 'Infuse the vanilla':{t:'Let the vanilla steep',scene:'steep',acts:['Take the pan off the heat.','Cover it and leave it for 20 minutes.','Rewarm it gently to 150–160°F.'],temp:'150–160',tempLabel:'After the rewarm'},
 'Whisk the yolks':{t:'Whisk the yolks',scene:'yolks',acts:['Put {yolks} egg yolks in a separate bowl.','Add {sugar} granulated sugar and {salt} fine sea salt.','Whisk until smooth.']},
 'Temper the yolks':{t:'Add warm dairy slowly',scene:'temper',say:'Whisk the whole time you pour.',acts:['Slowly whisk about a cup of warm dairy into the yolks.','Do that once more.','Pour the yolks back into the saucepan.']},
 'Cook the custard':{t:'Cook the custard',scene:'custard',acts:['Stir constantly over gentle heat. Don’t let it boil.','Stop at 170–175°F, when it lightly coats the spatula.']},
 'Strain':{t:'Strain the custard',scene:'strain',acts:['Fish out the vanilla pods.','Pour the custard through a fine-mesh sieve into a clean, heatproof bowl.'],tip:'The tiny black seeds will pass through. That’s the point.'},
 'Cool quickly':{t:'Give it an ice bath',scene:'ice',acts:['Set the bowl in ice water.','Stir now and then until it’s 40°F or below.']},
 'Age the base':{t:'Chill in the fridge',scene:'fridge',rest:true,acts:['Cover the bowl.','Refrigerate it for 4–12 hours.']},
 'Churn':{t:'Churn to soft serve',scene:'churn',texture:true,acts:['Pour the cold base into your prepared machine. Stay below the max fill line.','Churn it, usually for 20–30 minutes.','Stop when it looks like soft serve.'],tip:'Texture and your machine’s instructions come before the clock.'},
 'Harden':{t:'Freeze until firm',scene:'tub',rest:true,acts:['Spoon it into a chilled, freezer-safe container.','Cover it.','Freeze at 0°F or colder for 4–6 hours, until firm.']}
};
/* Recipes with a script of their own. brulee.js adds the second one. */
const SCRIPTS={vanilla:VANILLA};
const SCENE_N={split:3,warm:4,steep:3,yolks:3,temper:3,custard:2,strain:2,ice:2,fridge:2,churn:3,tub:3,blend:2,mixbowl:2,bake:2,fruit:3,cocoa:3,amber:3,butter:3};
const nb=h=>h.replace(/(\d+)–(\d+)((?:°F|\s?hours|\s?minutes))?/g,'<span class="nb">$&</span>');
/* One sentence, one tap. */
function sentences(x){const out=[];let s='';const t=String(x||'').replace(/\s+/g,' ').trim();for(let i=0;i<t.length;i++){s+=t[i];if(/[.!?]/.test(t[i])&&t[i+1]===' '&&/[A-Z“"({]/.test(t[i+2]||'')){out.push(s.trim());s=''}}if(s.trim())out.push(s.trim());return out}
function guideStep(r,i){const steps=cookSteps(r),s=steps[i],v=SCRIPTS[r.id]?.[s.t]||friendly(s,r)||null;
 const cold=/ice-water|refrigerate|harden|freeze/i.test(s.x||'')||/age|harden/i.test(s.t);
 return {s,i,N:steps.length,prep:!!s.prep,enjoy:!!s.enjoy,t:v?v.t:s.prep?'Gather your ingredients':s.t,say:v?.say,acts:s.prep||s.enjoy?[]:v?v.acts:sentences(s.x),scene:v?v.scene:sceneFor(s,r),
  temp:v?.temp||s.temp,tempLabel:v?.tempLabel,warn:s.warn,tip:v?.tip,timer:s.timer,timerLabel:s.timerLabel||s.t,rest:v?v.rest:(s.timer>=180&&cold),texture:v?v.texture:/^churn$/i.test(s.t),v}}
const doneActs=(ss,i)=>Array.isArray(ss.acts?.[i])?ss.acts[i]:[];
function quickComplete(ss,i){return ss.quickDone?.[i]===true}
function tokens(g,ss,r){const d=doneActs(ss,g.i),n=g.acts.length;if(g.v)return d.map(k=>g.v.tok?.[k]??k+1).join(' ');const N=SCENE_N[g.scene]||1,k=n?Math.round(d.length/n*N):0;return Array.from({length:k},(_,j)=>j===2&&g.scene==='temper'&&isBru(r)?'all':j+1).join(' ')}
const gotOf=r=>{const c=S.checks[r.id]||{},l=ingList(r);return {got:l.filter(x=>c[x.id]).length,all:l.length}};

/* Sessions: starting a second recipe parks the first one, so a base chilling overnight never loses its place. */
const hasProgress=ss=>!!ss&&(ss.i>0||doneActs(ss,0).length>0||Object.keys(ss.quickDone||{}).length>0);
function startSession(id){
 if(!S.session||S.session.rid!==id){if(S.session&&R(S.session.rid)&&hasProgress(S.session))S.parked[S.session.rid]=S.session;S.session=S.parked[id]||{rid:id,f:factor(id),i:0,ok:{},acts:{},temps:{},quickDone:{},started:Date.now()};delete S.parked[id]}
 const ss=S.session;ss.acts=ss.acts||{};ss.temps=ss.temps||{};ss.ok=ss.ok||{};ss.quickDone=ss.quickDone||{};if(ss.i===0&&!hasProgress(ss))ss.f=factor(id);ss.at=Date.now();save();return ss}
const sessions=()=>[S.session,...Object.values(S.parked||{})].filter(x=>x&&R(x.rid)&&hasProgress(x));

function thermo(g,ss){const m=String(g.temp||'').match(/(≤)?\s*(-?\d+)(?:\s*[–-]\s*(-?\d+))?/);if(!m)return '';const a=+m[2],b=m[3]?+m[3]:null;
 if((!m[1]&&b==null)||(m[1]&&a<20))return `<p class="temp big">${icon('therm',20)} ${esc(fmtTemp(g.temp))}</p>`;
 const lo=m[1]?32:a,hi=m[1]?a:b,min=m[1]?30:Math.max(40,a-90),max=m[1]?180:b+45,start=ss.temps?.[g.i]??(m[1]?160:min+8),pc=x=>`calc(19px + (100% - 38px)*${((x-min)/(max-min)).toFixed(4)})`,trk=`linear-gradient(90deg,#EBD8B6 ${pc(lo-1)},#2F8DCB ${pc(lo-1)} ${pc(hi+1)},#F9B4C6 ${pc(hi+1)})`;
 return `<div class="tool thermo" id="thermo" data-lo="${lo}" data-hi="${hi}" data-cool="${m[1]?1:''}"><div class="th-top"><b class="th-n"><span id="th-n">${start}</span>°F</b><span class="th-t">${esc(g.tempLabel?g.tempLabel+': ':'Target: ')}${esc(fmtTemp(g.temp))}</span></div>
  <div class="th-track"><input type="range" id="th-r" style="--trk:${trk}" min="${min}" max="${max}" value="${start}" step="1" aria-label="What your thermometer says"></div><p class="th-m" id="th-m" role="status">${ss.temps?.[g.i]!=null?thermoSay(start,lo,hi,!!m[1])[1]:'Slide to what your thermometer says.'}</p></div>`}
function thermoSay(v,lo,hi,cool){if(cool)return v<=hi?['ok','That’s cold enough.']:['go',`Keep stirring. ${v-hi}° to go.`];
 return v<lo?['go',`Keep going. ${lo-v}° to go.`]:v<=hi?['ok','That’s it. Right in the window.']:['hot','Too hot. Take the pan off the heat now.']}
function onThermo(inp,commit){const b=$('#thermo');if(!b)return;const v=+inp.value,ss=S.session,g=guideStep(R(ss.rid),ss.i),[k,msg]=thermoSay(v,+b.dataset.lo,+b.dataset.hi,!!b.dataset.cool);
 $('#th-n').textContent=v;const m=$('#th-m');if(m.textContent!==msg)m.textContent=msg;b.dataset.s=k;inp.setAttribute('aria-valuetext',v+' degrees Fahrenheit. '+msg);ss.temps[ss.i]=v;if(k==='ok'){if(b.dataset.was!=='ok')snd('right');ss.ok[ss.i]=true}b.dataset.was=k;if(commit)save()}

const windowText=(g,from)=>{const m=(g.v?g.acts.join(' '):g.s.x||'').match(/(\d+)–(\d+) hours/);if(!m)return '';const a=from+m[1]*36e5,b=from+m[2]*36e5;return `${/age|chill/i.test(g.s.t)?'Churn it anytime from':'It’ll be firm between'} <b class="nb">${clock(a)} ${dayWord(a)}</b> ${/age|chill/i.test(g.s.t)?'to':'and'} <b class="nb">${clock(b)} ${dayWord(b)}</b>.`};
function timerTool(g,r){if(!g.timer)return '';return `<div class="tool tmr" id="tmr" data-key="${esc(r.id+'/'+g.i)}">${timerInner(g,r)}</div>`}
function timerInner(g,r){const key=r.id+'/'+g.i,t=timerFor(key),long=g.timer>=120,name=g.timer>=60&&g.timer%60===0?(g.timer/60)+'-hour':g.timer+'-minute';
 const bell=`<label class="toggle bell"><input type="checkbox" class="ckb" data-pref="chime" ${S.prefs.chime?'checked':''}><span>Chime when it’s done <span class="soft small">(while the app is open)</span></span></label>`;
 if(!t)return `<button class="btn berry wide" data-act="tmr" data-a="start">${icon('timer',22)} Start ${name} timer</button>${long?`<p class="tw">Starting now? ${windowText(g,now())||`It’ll be ready at <b class="nb">${clock(now()+g.timer*6e4)} ${dayWord(now()+g.timer*6e4)}</b>.`}</p>`:''}`;
 const done=t.state==='done';
 return `<div class="ring ${done?'done':''}" data-ring="${esc(t.id)}" style="--left:${done?0:tLeft(t)/t.dur}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="rv" cx="60" cy="60" r="52" pathLength="100"/></svg><b class="tm" data-tm="${esc(t.id)}">${done?'Done':fmtT(tLeft(t))}</b></div>
 <div class="tr"><b>${done?'Time’s up.':t.state==='pause'?'Paused':esc(g.timerLabel)}</b><div class="row">${done?`<button class="btn sm line" data-act="tmr" data-a="more">+ 5 min</button>`:t.state==='run'?`<button class="btn sm line" data-act="tmr" data-a="pause">Pause</button>`:`<button class="btn sm" data-act="tmr" data-a="resume">Resume</button>`}<button class="btn sm line" data-act="tmr" data-a="clear">${done?'Clear':'Reset'}</button></div></div>
 ${long&&!done?`<p class="tw">${windowText(g,t.end-t.dur)}</p>`:''}${done?'':bell}`}
function refreshStepTimer(){const b=$('#tmr');if(!b||!S.session)return;const r=R(S.session.rid);if(r)b.innerHTML=timerInner(guideStep(r,S.session.i),r)}
const TEX=[['Still liquid','Keep going.',`<path d="M4 40c10-5 18 5 28 0s18-5 28 0 18 5 28 0v34H4z"/>`],['Slushy','Getting there. Keep churning.',`<path d="M4 38l12-9 12 8 14-11 15 11 13-8 18 9v36H4z"/>`],['Soft serve','That’s it. Stop here.',`<path d="M8 74c-6-10 2-20 12-20-4-10 6-18 16-15 1-10 8-14 11-22 8 6 11 14 9 22 10-1 16 7 12 15 11 0 17 10 11 20z"/>`]];
/* A question with three pictures. The last item is the instruction that answer finishes: 'last', a step number, or -1 for none. */
const TEXTURES={soft:{q:'What does it look like?',list:TEX.map((x,k)=>[...x,k===2?'last':-1])}};
const texOf=g=>TEXTURES[g.texture===true?'soft':g.texture]||TEXTURES.soft;
const textureTool=(ss,r,i,T)=>`<div class="tool tex" id="tex"><p class="fl">${T.q}</p><div class="tx">${T.list.map(([l,,d],k)=>`<button data-act="tex" data-k="${k}" aria-pressed="${ss.tex?.[i]===k}"><svg viewBox="0 0 92 80" fill="${lookOf(r)[0]}" stroke="${lookOf(r)[1]}" stroke-width="3" stroke-linejoin="round" aria-hidden="true">${d}</svg>${l}</button>`).join('')}</div><p class="th-m" id="tex-m" role="status">${ss.tex?.[i]!=null?T.list[ss.tex[i]][1]:''}</p></div>`;

const warnNote=g=>g.warn?`<div class="note dark">${I.warn}<div>${esc(g.warn)}</div></div>`:'';
const FREEZER='Using a freezer-bowl machine? The bowl has to be fully frozen first. KitchenAid says at least 16 hours.';
function guideView(id,quick){const r=R(id);if(!r||!r.steps||!r.steps.length)return V.missing();
 const ss=startSession(id);ss.i=Math.min(ss.i,cookSteps(r).length-1);const g=guideStep(r,ss.i),f=ss.f,key=id+'/'+ss.i,van=id==='vanilla',done=quickComplete(ss,ss.i);
 if(g.enjoy)return finishView(r,ss);
 const got=gotOf(r),first=firstOpen(g,ss);
 const bar=`<header class="g-top"><button class="ib" data-act="exitcook" aria-label="Save my place and leave">${I.close}</button><div class="g-prog" role="progressbar" aria-valuemin="1" aria-valuemax="${g.N}" aria-valuenow="${ss.i+1}" aria-label="Step ${ss.i+1} of ${g.N}">${Array.from({length:g.N-1},(_,k)=>`<i class="${k<ss.i||(k===ss.i&&done)?'was':k===ss.i?'on':''}"></i>`).join('')}<svg viewBox="-50 -98 100 132" aria-hidden="true">${CHERRY}</svg></div>${BELLA.on?`<button class="ib askb" data-act="bella" aria-label="Ask Bella"><span class="b-orb">${bellaOrb()}</span></button>`:''}<button class="ib" data-act="guidemenu" aria-label="More">${I.more}</button></header>`;
 const list=g.prep?`${(r.groups||[]).map(gr=>`${r.groups.length>1?`<div class="gname">${esc(gr.name)}</div>`:''}<ul class="ing">${gr.items.map(x=>`<li><label><input type="checkbox" data-chk="${esc(x.id)}" ${S.checks[id]?.[x.id]?'checked':''}><span class="amt">${fmtAmt(x.amt*f,x.unit)}</span><span class="nm">${esc(x.name)}${/yolk/i.test(x.name)&&x.unit==='g'?` <span class="soft small">(${yolkCount(x.amt*f)})</span>`:''}${x.opt?' <span class="soft small">(optional)</span>':''}</span></label></li>`).join('')}</ul>`).join('')}
   <div class="note pinkn" style="margin-top:20px"><b>Before you start:</b> ${isBru(r)?`find ${bruCount(r,f)} ten-ounce ramekins, a deep baking pan that holds them, and a kitchen torch. Start about 7½ hours before you want to serve it, or the day before.`:`prepare your ice cream maker the way its manual says${f>1?', and plan to churn in batches below the max fill line':''}. ${FREEZER}`}</div>`
  :`<ul class="acts">${g.acts.map((a,k)=>{const on=doneActs(ss,g.i).includes(k);return `<li><button class="act ${!on&&k===first?'now':''}" data-act="do" data-k="${k}" aria-pressed="${on}"><span class="tk">${icon('check',20)}</span><span class="tx1">${nb(fill(a,r,f))}</span></button></li>`}).join('')}</ul>`;
 return {full:true,bg:'#FF9DBF',cls:'cooking'+(quick?' quick-screen':''),cook:true,html:`<div class="guide ${quick?'quick':''}" data-step="${esc(key)}" role="region" aria-label="Making ${esc(r.title)}">${bar}
 <div class="g-body" id="cookbody"><div class="g-stage" ${g.prep&&!van?`style="--got:${got.all?got.got/got.all:0}"`:''}><div class="scw">${sceneSVG(g.prep?(van?'prep':id==='brulee'?'bprep':'pantry'):g.scene,r,g.prep?Object.keys(S.checks[id]||{}).join(' '):tokens(g,ss,r))}</div></div>
 <section class="g-sheet"><p class="g-meta">${esc(van?'Vanilla Bean, Batch No. 001':r.title)}${f===1?'':', '+factorLabel(f).toLowerCase()}<span>Step ${ss.i+1} of ${g.N}</span></p><div class="g-hd"><h2 tabindex="-1" data-step-title>${esc(g.t)}</h2><button class="ib g-hear" data-act="readstep" aria-pressed="false" aria-label="Read this step aloud">${I.voice}</button></div>
 ${g.prep?`<p class="g-line" id="pgt">${got.got===got.all&&got.all?'Everything’s ready.':got.got?`${got.got} of ${got.all} ready.`:'Weigh everything before you start.'}</p>`:g.say?`<p class="g-line">${esc(g.say)}</p>`:''}${g.v?.warnFirst?warnNote(g):''}
 ${list}${g.texture==='jiggle'?timerTool(g,r)+textureTool(ss,r,g.i,texOf(g))+thermo(g,ss):(g.tempLabel?timerTool(g,r)+thermo(g,ss):(g.prep?'':thermo(g,ss))+timerTool(g,r))+(g.texture?textureTool(ss,r,g.i,texOf(g)):'')}
 ${g.v?.warnFirst?'':warnNote(g)}${g.tip?`<p class="note pinkn">${esc(g.tip)}</p>`:''}
 ${g.rest?`<div class="note pinkn rest"><b>Your place is saved.</b> Close the app and come back when it’s ready.<br><button class="link" data-act="exitcook">Look around while you wait</button></div>`:''}
 ${ss.i===1&&quick?'<p class="g-swipe">Swipe right to go back a step.</p>':''}</section></div>
 <footer class="g-foot2"><span class="sr" id="quick-status" role="status"></span>${ss.i>0?`<button class="ib backb" data-act="quick-back" aria-label="Previous step">${I.back}</button>`:''}<button class="btn wide ${done?'go':''}" id="gobtn" data-act="${done?'next':'quick-complete'}">${done?nextLabel(ss.i,g.N,r):'Mark step complete'}</button></footer></div>`,after:()=>{keepAwake(!g.rest);renderDock()}}}
const nextLabel=(i,N,r)=>i===N-2?(r.id==='vanilla'?'See your first scoop':isBru(r)?'Pick up a spoon':'Take a scoop'):'Next step';
const firstOpen=(g,ss)=>{const d=doneActs(ss,g.i);return g.acts.findIndex((_,k)=>!d.includes(k))};

/* Ticking updates the picture in place, so nothing flickers. */
function paintStep(hit){const ss=S.session,r=R(ss.rid),g=guideStep(r,ss.i),d=doneActs(ss,ss.i),nowK=firstOpen(g,ss),sc=$('.g-stage .scene');
 $$('.act').forEach((b,k)=>{b.setAttribute('aria-pressed',d.includes(k));b.classList.toggle('now',k===nowK)});
 if(sc&&!g.prep){sc.dataset.on=tokens(g,ss,r);if(hit!=null){sc.classList.remove('hit-'+(hit+1));void sc.getBoundingClientRect();sc.classList.add('hit-'+(hit+1))}}
 const b=$('#gobtn'),done=quickComplete(ss,ss.i),dot=$$('.g-prog i')[ss.i];if(b){const was=b.dataset.act;b.dataset.act=done?'next':'quick-complete';b.textContent=done?nextLabel(ss.i,g.N,r):'Mark step complete';b.classList.toggle('go',done);if(done&&was!=='next')$('#quick-status').textContent='Step complete. Next step is ready.'}
 if(dot)dot.className=done?'was':'on'}
function doAct(k){const ss=S.session,i=ss.i,g=guideStep(R(ss.rid),i),d=doneActs(ss,i).slice(),at=d.indexOf(k);at>=0?d.splice(at,1):d.push(k);ss.acts[i]=d;snd(at>=0?'uncheck':d.length===g.acts.length?'done':'check',d.length);if(d.length===g.acts.length)ss.quickDone={...ss.quickDone,[i]:true};else if(quickComplete(ss,i)){const q={...ss.quickDone};delete q[i];ss.quickDone=q}
 ss.at=Date.now();save();paintStep(at>=0?null:k);if(at<0&&d.length<g.acts.length)showNext(i,g.v?.hold?.[k]??450)}
/* Let the picture answer first, then bring the next line up. */
let nextT=null;
function showNext(i,wait){clearTimeout(nextT);nextT=setTimeout(()=>{if($('.guide')&&S.session?.i===i)$('.act.now')?.scrollIntoView?.({block:'nearest',behavior:REDUCED()?'auto':'smooth'})},REDUCED()?0:wait)}
function activeQuick(){const m=/^#(?:quick|cook)-(.+)$/.exec(location.hash);return !!m&&S.session?.rid===m[1]}
function moveQuick(kind){if(!activeQuick())return false;const ss=S.session,r=R(ss.rid),i=ss.i,last=cookSteps(r).length-1;
 if(kind==='complete'&&i<last&&!quickComplete(ss,i)){snd('done');ss.quickDone={...ss.quickDone,[i]:true};const g=guideStep(r,i);if(g.prep){S.checks[r.id]=Object.fromEntries(ingList(r).map(x=>[x.id,true]));paintPrep()}else{(ss.acts=ss.acts||{})[i]=g.acts.map((_,k)=>k)}ss.at=Date.now();save();paintStep();return true}
 if(kind==='next'&&i<last&&quickComplete(ss,i)){snd('next');ss.i=i+1;S.timers=S.timers.filter(t=>t.key!==r.id+'/'+i)}else if(kind==='back'&&i>0){snd('back');ss.i=i-1}else return false;
 ss.at=Date.now();save();render();focusQuickStep();return true}
function paintPrep(){const ss=S.session,r=ss&&R(ss.rid);if(!r)return;const c=S.checks[r.id]||{},g=gotOf(r),sc=$('.g-stage .scene');$$('.guide [data-chk]').forEach(x=>{x.checked=!!c[x.dataset.chk]});if(sc){sc.dataset.on=Object.keys(c).join(' ');$$('[data-i]',sc).forEach(x=>x.classList.toggle('on',!!c[x.dataset.i]))}$('.g-stage')?.style.setProperty('--got',g.all?g.got/g.all:0);const p=$('#pgt');if(p)p.textContent=g.got===g.all?'Everything’s ready.':g.got?`${g.got} of ${g.all} ready.`:'Weigh everything before you start.'}
function focusQuickStep(){const h=$('.guide [data-step-title]');if(h)h.focus({preventScroll:true})}
function quickSwipeBack(x,y,endX,endY){const dx=endX-x,dy=Math.abs(endY-y);return dx>=58&&dx>=dy*1.5}

/* ---------- the finish ---------- */
function finishView(r,ss){if(isBru(r))return bruFinish(r,ss);const first=r.id==='vanilla'&&!S.gift.done,cherry=ss.cherry;
 return {full:true,bg:'#FF9DBF',cls:'cooking',cook:true,html:`<div class="finish ${cherry?'topped':''}" id="finish"><button class="ib backb" data-act="quick-back" aria-label="Previous step">${I.back}</button><div class="fin-t"><h2 class="g-h" tabindex="-1" data-step-title>${first?'First scoop!':'Enjoy.'}</h2><p class="fin-s">${first?'Life is better with a cherry on top.':'You made this.'}</p></div>
 <div class="fin-pic"><div class="fin-ram">${ramekin(r,{cherry:false})}</div><button class="fin-ch" id="cherry" data-act="cherry" aria-label="Put the cherry on top"><svg viewBox="-50 -100 100 140" aria-hidden="true">${cherryOf(r)}</svg></button></div>
 <div class="g-foot"><div class="fin-a"><button class="btn wide" data-act="cherry">Put the cherry on top</button></div><div class="fin-b">${first?`<a class="btn wide" href="#home" data-act="quick-home">Open your creamery</a>`:`<a class="btn wide" href="#newbatch-${esc(r.id)}" data-act="finishcook">Record this batch</a><button class="btn line wide" data-act="endcook">Finish without recording</button>`}</div></div></div>`,after:()=>{keepAwake(false);mountCherry()}}}
function topIt(){const f=$('#finish');if(!f||f.classList.contains('topped'))return;f.classList.add('topped');snd('yay');if(S.session){S.session.cherry=true;save()}const c=$('#cherry');c.style.removeProperty('--cx');c.style.removeProperty('--cy');setTimeout(()=>sprinkleFrom(c,120,{power:13,spread:5}),REDUCED()?0:430);setTimeout(()=>$('.fin-b .btn')?.focus({preventScroll:true}),900)}
function mountCherry(){const c=$('#cherry');if(!c)return;let d=null;
 c.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;d={id:e.pointerId,x:e.clientX,y:e.clientY};try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('held')});
 c.addEventListener('pointermove',e=>{if(d?.id!==e.pointerId)return;c.style.setProperty('--cx',(e.clientX-d.x)+'px');c.style.setProperty('--cy',(e.clientY-d.y)+'px')});
 const up=e=>{if(d?.id!==e.pointerId)return;const m=Math.hypot(e.clientX-d.x,e.clientY-d.y);d=null;c.classList.remove('held');if(m>40)topIt();else{c.style.removeProperty('--cx');c.style.removeProperty('--cy')}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
/* The awning drops, and it lifts on the open shop. */
const dropTimers=rid=>{S.timers=S.timers.filter(t=>!(t.key||'').startsWith(rid+'/'))};
/* A finished batch used up its ingredients, so the recipe is ready to shop for again. */
const batchMade=(rid,on=todayISO())=>{S.made[rid]=on;dropTimers(rid);delete S.checks[rid]};
function awningTo(hash){const f=S.session;if(f)dropTimers(f.rid);S.gift.done=true;S.gift.opened=true;S.onb=true;flag(OPENED,true);flag(FINISHED,true);if(f?.rid==='vanilla'){batchMade('vanilla');S.toNote='vanilla';S.session=null}save();flush();
 if(REDUCED()||!document.body.animate){go(hash);return}
 const d=document.createElement('div');d.className='bigawn';document.body.appendChild(d);let ok=false;const fin=()=>{if(ok)return;ok=true;go(hash);const a=d.animate([{transform:'translateY(0)'},{transform:'translateY(-112%)'}],{duration:760,delay:220,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});a.onfinish=()=>d.remove();setTimeout(()=>d.remove(),1400)};
 const a=d.animate([{transform:'translateY(-112%)'},{transform:'translateY(0)'}],{duration:560,easing:'cubic-bezier(.3,1.100,.4,1)',fill:'forwards'});a.onfinish=fin;setTimeout(fin,800)}

/* ---------- extras ---------- */
let wake=null;
async function keepAwake(on){try{if(on&&S.prefs.awake!==false){if(!wake&&navigator.wakeLock&&!document.hidden){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}}else if(wake){const w=wake;wake=null;await w.release()}}catch(e){wake=null}}
function guideMenu(){const ss=S.session,r=R(ss.rid),g=guideStep(r,ss.i);sheet(`<h2>${esc(g.t)}</h2><div class="menu"><button data-act="readstep">${I.voice} <span class="vl">Read this step aloud</span></button><a href="#r-${esc(r.id)}" data-act="close">${I.book} See the full recipe</a><button data-act="timers">${I.timer} All timers</button>${r.id==='vanilla'?'':''}<button data-act="exitcook">${I.save} Save my place and leave</button><button data-act="restart">${I.reset} Start this batch over</button></div>
 ${'wakeLock' in navigator?`<label class="toggle" style="margin-top:8px"><input type="checkbox" class="ckb" data-pref="awake" ${S.prefs.awake!==false?'checked':''}><span>Keep the screen on while I cook</span></label>`:''}<label class="toggle"><input type="checkbox" class="ckb" data-pref="sound" ${S.prefs.sound!==false?'checked':''}><span>Happy sounds when I tap</span></label>`,{label:'Batch options'})}

/* Reading aloud: only on tap, always the current step. A recorded clip comes first, then Bella (voice.js), then the phone's own voice. */
let narrationAudio=null,narrationToken=0,deviceUtterance=null;
const guideText=(r,s,f)=>[s.t,plain(fill(s.x||'',r,f)),s.temp?'Target temperature: '+plain(fmtTemp(s.temp,false))+'.':'',s.warn||''].filter(Boolean).join(' ').trim();
function stopNarration(){narrationToken++;if(narrationAudio){narrationAudio.pause();narrationAudio=null}if(deviceUtterance){window.speechSynthesis?.cancel();deviceUtterance=null}
 $$('[data-act="readstep"]').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('on');const l=$('.vl',b);if(l)l.textContent='Read this step aloud';else b.setAttribute('aria-label','Read this step aloud')});$$('.steps li.reading').forEach(x=>x.classList.remove('reading'));const m=$('[data-act="readmethod"]');if(m){m.querySelector('.vl').textContent=m.dataset.label;m.setAttribute('aria-pressed','false')}}
const methodVoice=id=>EXTRAS.voices&&Object.hasOwn(globalThis.CHURNED_RECIPE_VOICES||{},id)?globalThis.CHURNED_RECIPE_VOICES[id]:'';
function bestVoice(){const vs=speechSynthesis.getVoices().filter(v=>/^en\b/i.test(v.lang)),rank=v=>(/enhanced|premium|natural|siri/i.test(v.name)?4:0)+(/^en-US$/i.test(v.lang)?2:0)+(v.default?1:0)+(v.localService?1:0);return vs.sort((a,b)=>rank(b)-rank(a))[0]||null}
function speak(parts,onDone,onFail,onPart){const n=narrationToken;if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){onFail();return}const q=parts.flatMap((p,k)=>sentences(p).map((t,j)=>[t,j?-1:k]));let i=0;const next=()=>{if(n!==narrationToken)return;if(i>=q.length){onDone();return}const [t,k]=q[i++];if(k>=0)onPart?.(k);const u=new SpeechSynthesisUtterance(t);u.voice=bestVoice();u.lang=u.voice?.lang||'en-US';u.rate=.94;u.onend=next;u.onerror=()=>{if(n===narrationToken)onFail()};deviceUtterance=u;speechSynthesis.speak(u)};next()}
const reading=()=>!!deviceUtterance||!!narrationAudio||!!RD;
function readStep(b){if(reading()){stopNarration();return}const ss=S.session,r=ss&&R(ss.rid);if(!r)return;stopNarration();$$('[data-act="readstep"]').forEach(x=>{x.setAttribute('aria-pressed','true');x.classList.add('on');const l=$('.vl',x);if(l)l.textContent='Stop reading';else x.setAttribute('aria-label','Stop reading')});
 speak([sayStep(r,ss.i,ss.f)],stopNarration,()=>{stopNarration();toast('Voice isn’t available here. The written step is still on screen.')})}
function readMethod(b){if(b.getAttribute('aria-pressed')==='true'){stopNarration();return}const r=R(b.dataset.id);if(!r?.steps?.length)return;stopNarration();const f=factor(r.id),n=narrationToken,file=f===1&&methodVoice(r.id),fail=()=>{if(n===narrationToken){stopNarration();toast('Audio couldn’t play. The written method is below.')}};
 b.setAttribute('aria-pressed','true');$('.vl',b).textContent='Stop';
 if(file&&/^audio\/recipes\/[a-z0-9-]+\.mp3$/.test(file)){const a=narrationAudio=new Audio(file);a.onended=()=>{if(n===narrationToken)stopNarration()};a.onerror=fail;a.play().catch(fail);return}
 /* The step she is hearing lights up on the page. */
 speak(sayMethod(r,f),stopNarration,fail,k=>{$$('.steps li').forEach((x,j)=>x.classList.toggle('reading',j===k))})}
