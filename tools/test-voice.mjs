/* Bella, the voice helper: what she says, what she can do, and that no secret ever ships. No calls are made here. */
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {loadApp,read,root} from './load-app.mjs';
const a=loadApp(),rec=JSON.parse(fs.readFileSync(path.join(root,'tools/voice-agent.json'),'utf8')),S=a.read();S.gift.opened=true;S.gift.done=true;
/* the app and the record of the two assistants agree */
assert.equal(a.BELLA.helper,rec.helper.agent_id);assert.equal(a.BELLA.reader,rec.reader.agent_id);for(const k of ['helper','reader'])assert.deepEqual(rec[k].answers_only_from,['jkling1.github.io','churntup.com','www.churntup.com'],'only Churned’s own addresses');assert(rec.reader.app_may_set_first_message&&!rec.helper.app_may_set_first_message);
const tools=Object.keys(a.TOOLS).sort();assert.deepEqual(rec.helper.tools.map(t=>t.name).sort(),tools,'every tool she has is one the app can do');
const page=rec.helper.tools.find(t=>t.name==='churned_open_page').parameters.page.enum;assert.deepEqual([...page].sort(),Object.keys(a.PLACES).sort());for(const [k,[h]] of Object.entries(a.PLACES))assert(!a.viewFor(h).html.includes('This page melted away'),k);
/* no key, in any file that gets published */
const files=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);e.isDirectory()?walk(f):files.push(f)}})(path.join(root,'dist'));
for(const f of files.filter(f=>/\.(js|html|css|txt|webmanifest)$/.test(f)))assert(!/xi-api-key["']?\s*[:=]\s*["'][^"']|\bsk_[a-f0-9]{24,}|\bsk-[A-Za-z0-9]{20,}|api[_-]?key["']?\s*[:=]\s*["'][A-Za-z0-9_-]{12,}/i.test(fs.readFileSync(f,'utf8')),'a key is in '+f);
/* nothing listens or talks until a tap */
assert(!read('index.html').includes('voice/elevenlabs.js'),'the voice library only loads when she asks for it');const v=read('js/voice.js');assert.equal((v.match(/startSession\(\{agentId/g)||[]).length,1);
/* every spoken line is words, for every recipe and batch size */
const bad=/[⅛¼⅓½⅔¾⅞°≈≤×–—·&$<>{}]|\b(tsp|tbsp|mL|oz|undefined|NaN|null)\b|\d\s?g\b|\.\.|,\.|\s{2}/;let lines=0,longest=0;const line=(x,w)=>{lines++;longest=Math.max(longest,x.length);assert(x.length&&!bad.test(x),`${w}: ${x}`)};
for(const r of a.RECIPES.filter(r=>r.steps))for(const f of [.5,1,2,1.5,.25,.75]){a.sayMethod(r,f).forEach((x,i)=>line(x,`${r.id} method ${i+1} at ${f}`));for(let i=0;i<a.cookSteps(r).length;i++)line(a.sayStep(r,i,f),`${r.id} step ${i+1} at ${f}`)}
/* about 13 letters a second at her pace, with room to spare under the longest call */
assert(longest/13<rec.reader.longest_call_seconds*.85,`the longest part takes about ${Math.round(longest/13)} seconds to read`);
/* amounts come out as written */
const V=a.RECIPES[0];assert.equal(a.sayIng(V,1)[0],'400 grams heavy cream.');assert.equal(a.sayIng(V,2)[0],'800 grams heavy cream.');assert.equal(a.say('Cook to 170–175°F · 77–79°C'),'Cook to 170 to 175 degrees Fahrenheit');assert.equal(a.say('½ tsp'),'half a teaspoon');assert.equal(a.say('1½ cups'),'1 and a half cups');assert.equal(a.say('$4.25'),'4 dollars and 25 cents');
/* she finds the recipe someone means */
for(const [q,id] of [['vanilla','vanilla'],['the vanilla one','vanilla'],['brulee','brulee'],['crème brûlée','brulee'],['pistacio','pistachio'],['raspberry','raspberry'],['strawberries and cream','strawberry'],['cookies and cream','cookies'],['peanut butter','pb']]){const l=a.pickRecipe(q);assert(l.length>=1&&l.some(r=>r.id===id)||!a.RECIPES.some(r=>r.id===id),q+' found '+l.map(r=>r.id))}
/* the tools: exact words, waits are respected, nothing throws */
const T=a.toolbox(),ask=(n,x)=>T['churned_'+n](x);let n=0;const say=async(name,x,re)=>{const t=await ask(name,x);assert.equal(typeof t,'string');assert(re.test(t),`${name} ${JSON.stringify(x)}: ${t}`);n++;return t};
await say('cooking_step',{action:'next'},/not cooking anything/);await say('start_cooking',{recipe:'vanilla'},/Madagascar Vanilla Bean, full batch, step 1 of 13/);assert.equal(S.session.rid,'vanilla');
await say('cooking_step',{action:'ingredients'},/^READ THIS: Full batch\. 400 grams heavy cream\./);await say('cooking_step',{action:'whats_left'},/heavy cream/);
let held=0;for(let i=0;i<40&&S.session?.i<12;i++){const was=S.session.i,t=await ask('cooking_step',{action:'next'});if(S.session.i===was){assert(/Do not move on yet/.test(t));held++}else assert(t.startsWith('READ THIS: '))}assert.equal(S.session.i,12);assert(held>=2,'chilling and hardening are not skipped by one “next”');
await say('cooking_step',{action:'next'},/finished/);await say('cooking_step',{action:'back'},/^READ THIS: Step 12/);
await say('timer',{action:'start',minutes:12,label:'Cookies'},/^Timer started: 12 minutes/);await say('timer',{action:'check'},/Cookies: 12 minutes left/);await say('timer',{action:'stop',label:'cookies'},/^Stopped/);await say('timer',{action:'start',minutes:99999},/up to 24 hours/);
await say('shopping_list',{action:'add_item',item:'waffle cones'},/^Added waffle cones\. 1 thing left/);await say('shopping_list',{action:'check_off',item:'the waffle cones'},/0 things left/);await say('shopping_list',{action:'read'},/empty/);
await say('open_page',{page:'brulee'},/^Opened\. Ice Cream Brûlée/);await say('open_page',{page:'business_game'},/Road to Opening Day/);await say('open_page',{page:'__proto__'},/There is no page called __proto__/);
await say('look_up_recipe',{recipe:'pistachio',part:'summary'},/Allergens listed: milk, eggs, pistachios\./);await say('look_up_recipe',{recipe:'purple dinosaur',part:'method'},/No recipe here matches/);await say('read_aloud',{what:'letter_from_jordan'},/^READ THIS: /);await say('read_aloud',{what:'business_plan'},/still blank/);
await say('handbook',{question:'my ice cream is icy'},/water/i);await say('handbook',{question:'how tall is the Eiffel Tower'},/does not cover/);
for(const t of rec.helper.tools){const [k,p]=Object.entries(t.parameters).find(([,p])=>p.enum)||[];for(const x of p?.enum||[])await say(t.name.slice(8),{[k]:x},/./);await say(t.name.slice(8),{},/./);await say(t.name.slice(8),undefined,/./)}
/* a page inside the preview never tries to call */
assert.equal(a.canBella(),false);
console.log(`${lines} spoken lines are all plain words, ${tools.length} things she can do were tried ${n} ways, and no key is in the app.`);
