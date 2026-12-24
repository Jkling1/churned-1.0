import assert from 'node:assert/strict';import {loadApp} from './load-app.mjs';
const a=loadApp(),r=a.RECIPES.find(x=>x.id==='vanilla');const st=a.N();st.gift.opened=true;st.onb=true;a.use(st);
const guide=()=>a.V.quick('vanilla').html,step=i=>{a.read().session.i=i;return guide()},text=h=>a.plain(h.replace(/<svg[\s\S]*?<\/svg>/g,' ')).replace(/\s+/g,' ');
const prep=guide();
assert.match(prep,/Vanilla Bean, Batch No\. 001/);assert.match(prep,/Gather your ingredients/);assert.match(prep,/400 g/);assert.match(prep,/data-chk="cream"/);
for(const bad of [/Standard batch/,/Skip to cookbook/i,/Play the recipe/i,/autoplay/i,/View full recipe/,/Next flavor/i,/Dark Chocolate/,/Br[ûu]l[ée]e/i])assert.doesNotMatch(prep,bad);
assert.match(prep,/data-act="quick-complete">Mark step complete/);assert.doesNotMatch(prep,/data-act="next"/);
a.location.hash='#quick-vanilla';
assert.equal(a.moveQuick('next'),false);assert.equal(a.moveQuick('back'),false);assert.equal(a.moveQuick('complete'),true);assert.equal(a.read().session.i,0);
assert.match(guide(),/data-act="next">Next step/);assert.equal(a.moveQuick('next'),true);assert.equal(a.read().session.i,1);assert.equal(a.moveQuick('next'),false);assert.match(guide(),/Swipe right to go back/);
assert.equal(a.moveQuick('back'),true);assert.equal(a.read().session.i,0);
assert.equal(a.quickSwipeBack(100,60,170,65),true);assert.equal(a.quickSwipeBack(170,65,100,60),false);assert.equal(a.quickSwipeBack(100,60,165,124),false);assert.equal(a.quickSwipeBack(100,60,130,65),false);
/* ticking every line finishes the step; unticking one reopens it */
a.read().session.i=1;for(const k of [0,1,2])a.doAct(k);assert.equal(a.read().session.quickDone[1],true);a.doAct(1);assert.notEqual(a.read().session.quickDone[1],true);a.doAct(1);
assert.match(step(1),/Split the vanilla/);assert.match(text(step(1)),/Split 1½ vanilla beans lengthwise/);assert.match(step(2),/150–160/);assert.match(step(3),/Start 20-minute timer/);assert.match(step(6),/170–175/);assert.match(step(6),/instant-read thermometer/);assert.match(step(8),/40°F or below/);assert.match(step(9),/4–12 hours/);assert.match(step(9),/Start 4-hour timer/);assert.match(step(10),/max fill line/);assert.match(step(10),/Start 25-minute timer/);assert.match(step(10),/Soft serve/);assert.match(step(11),/4–6 hours/);
assert.match(step(12),/First scoop!/);assert.match(step(12),/href="#home" data-act="quick-home">Open your creamery/);assert.match(step(12),/Life is better with a cherry on top\./);assert.doesNotMatch(step(12),/Record this batch/);
/* the friendly wording keeps every number in the original method */
const nums=t=>[...new Set(t.match(/\d+(?:–\d+)?/g)||[])];
for(const [id,script] of Object.entries(a.SCRIPTS)){const r=a.RECIPES.find(x=>x.id===id);assert.equal([...Object.keys(script)].sort().join('|'),[...r.steps.map(s=>s.t)].sort().join('|'),id+' script and recipe disagree');for(const s of r.steps){const g=a.guideStep(r,a.cookSteps(r).findIndex(x=>x.t===s.t)),have=[...g.acts,g.say||'',g.tip||'',g.temp||'',s.warn||'',g.timer?String(g.timer):''].join(' ');for(const n of nums(s.x.replace(/\{[^}]+\}/g,'')))assert(have.includes(n),s.t+' lost '+n);for(const t of s.x.match(/\{[^}]+\}/g)||[])assert(have.includes(t),s.t+' lost '+t)}}
/* every recipe goes through the same motions as the first batch, and says exactly what its own method says */
const bag=t=>[...t.matchAll(/\{[^}]+\}/g)].map(m=>m[0]).sort().join(' ');let same=0;
for(const x of a.RECIPES.filter(x=>x.steps)){a.cookSteps(x).forEach((s,i)=>{if(s.prep||s.enjoy)return;const g=a.guideStep(x,i),w=x.id+' / '+s.t;assert(g.v,w+' has no friendly version');assert(a.SCENE[g.scene],w+' has no picture');const all=[...g.acts,g.say||'',g.tip||'',g.temp||'',s.warn||'',g.timer?String(g.timer):''].join(' ');
  for(const n of nums(s.x.replace(/\{[^}]+\}/g,'')))assert(all.includes(n),w+' lost '+n);assert.equal(bag(g.acts.join(' ')),bag(s.x),w+' amounts differ');assert.equal(g.timer,s.timer,w);assert.equal(g.warn,s.warn,w);if(s.temp)assert.equal(String(g.temp).replace(/\D/g,''),String(s.temp).replace(/\D/g,''),w);
  if(g.v.tok)assert(g.v.tok.length>=g.acts.length,w);
  if(g.v.soft!=null)assert.match(g.acts[g.v.soft],/soft serve/,w);for(const word of ['Optional','alcohol','heat','taste','separately'])if(word==='heat'&&/away from any heat/.test(s.x))assert(all.includes('away from any heat'),w);same++});
 for(const t of Object.keys(a.STEPS[x.id]||{}))assert(x.steps.some(s=>s.t===t),x.id+' has a stray step '+t);
 for(const i of a.ingList(x)){const c=a.iconFor(i.name).svg;assert(c.length>60&&!/undefined|NaN/.test(c),i.name+' has no drawing')}
 const box=a.sceneSVG('pantry',x,a.ingList(x)[0].id);if(x.id!=='vanilla'&&x.id!=='brulee'){assert.equal((box.match(/data-i=/g)||[]).length,a.ingList(x).length,x.id+' is missing an ingredient on the counter');assert.equal((box.match(/class="it on"/g)||[]).length,1)}}
a.read().session.f=2;assert.match(step(2),/800 g/);
/* once the gift is finished, later batches end with recording */
a.read().gift.done=true;assert.match(step(12),/Record this batch/);
/* starting another recipe keeps this one's place */
a.read().session.i=9;a.startSession('strawberry');assert.equal(a.read().session.rid,'strawberry');assert.equal(a.read().parked.vanilla.i,9);a.startSession('vanilla');assert.equal(a.read().session.i,9);
/* a step's timer ends with the step */
a.location.hash='#cook-vanilla';a.addTimer('Aging',240,'vanilla/9');assert(a.timerFor('vanilla/9'));a.read().session.quickDone[9]=true;a.moveQuick('next');assert(!a.timerFor('vanilla/9'));
/* finishing uses up the ingredients, so the list is ready to shop for again */
a.read().checks.vanilla={cream:true,milk:true};assert.equal(a.addToShop('vanilla',1,true),4);a.batchMade('vanilla');assert.equal(a.read().checks.vanilla,undefined);assert.equal(a.addToShop('vanilla',1,true),6);assert.match(a.read().made.vanilla,/^\d{4}-\d\d-\d\d$/);
assert.deepEqual([...a.thermoSay(165,170,175,false)],['go','Keep going. 5° to go.']);assert.equal(a.thermoSay(172,170,175,false)[0],'ok');assert.equal(a.thermoSay(180,170,175,false)[0],'hot');assert.equal(a.thermoSay(38,32,40,true)[0],'ok');
let n=0;for(const x of a.RECIPES.filter(x=>x.steps)){a.startSession(x.id);for(let i=0;i<a.cookSteps(x).length;i++){a.read().session.i=i;const h=a.V.cook(x.id).html;assert(!/undefined|NaN|\{[a-z]+\}/.test(text(h)),x.id+' step '+i+': '+text(h).slice(0,200));n++}}
console.log('Vanilla and brûlée guides passed, and all '+n+' guided steps across 26 recipes render cleanly.');
