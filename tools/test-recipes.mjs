import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {loadApp,root} from './load-app.mjs';
const a=loadApp(),val=x=>JSON.parse(JSON.stringify(x)),old=JSON.parse(fs.readFileSync(path.join(root,'tools/v34-recipes.json'),'utf8'));
/* Every id, quantity, unit, step, temperature, time, note and warning is exactly what v34 shipped. The additions are the brûlée and the Midnight Mint recipe Jordan sent. */
assert.deepEqual(val(a.RECIPES.filter(r=>r.id!=='brulee'&&r.id!=='midnight')),old.RECIPES.filter(r=>r.id!=='midnight'));assert.equal(a.RECIPES.length,old.RECIPES.length+1);const {brulee,...colls}=val(a.COLLECTIONS);assert.deepEqual(colls,old.COLLECTIONS);assert.equal(brulee.name,'Ice Cream Brûlée');
let complete=0,ideas=0,filled=0;
for(const r of a.RECIPES){const page=a.V.recipe(r.id).html;assert(!page.includes('Allergens:'));assert(a.LOOK[r.id]&&a.ON[r.id],r.id+' has no picture');
 if(r.status==='concept'){assert(page.includes('Proposed flavor components'));assert(!page.includes('Start making'));ideas++;continue}
 assert(r.groups?.length&&r.groups.every(g=>g.items.length),r.title+' missing ingredients');assert(r.steps?.length&&r.steps.every(s=>s.t&&s.x),r.title+' missing method');
 assert(page.includes('>Ingredients</h2>')&&page.includes('>Method</h2>'));assert(!page.includes('No ingredients yet.')&&!page.includes('No steps yet.'));assert(page.includes('Start making'));
 for(const s of r.steps){assert(page.includes(s.t));for(const f of [.5,1,2,4]){assert(!/\{[^{}]+\}/.test(a.fill(s.x,r,f)),r.title+' has an unfilled amount');filled++}
  /* splitting a step into tappable lines never loses or adds a word */
  assert.equal(a.sentences(s.x).join(' '),s.x.replace(/\s+/g,' ').trim());assert(a.SCENE[a.sceneFor(s,r)],r.title+': '+s.t)}
 complete++}
assert.equal(complete,27);assert.equal(ideas,2);
/* Midnight Mint, exactly as Jordan wrote it */
{const m=a.RECIPES.find(r=>r.id==='midnight'),amt=Object.fromEntries(a.ingList(m).map(i=>[i.id,i.amt+' '+i.unit]));assert.deepEqual(amt,{cream:'400 g',milk:'340 g',sugar:'125 g',dext:'25 g',mpow:'25 g',yolks:'70 g',leaves:'30 g',van:'5 g',salt:'1 g',mint:'0.125 tsp',dark:'80 g',semi:'30 g',cbut:'8 g'});
 const t=m.steps.map(s=>s.x).join(' ');for(const x of ['160°F','after 5 minutes','170–175°F','40°F or below','8–12 hours','90–95°F','20–30 minutes','final minute','at least 4 hours'])assert(t.includes(x),x);assert.equal(a.plain(a.fill('{mint}',m,1)),'⅛ tsp');assert.equal(a.plain(a.fill('{mint}',m,.5)),'a few drops');assert(a.V.recipe('midnight').html.includes('8–12'));assert(a.V.reserve().html.includes('#r-midnight'))}
a.read().scale.vanilla=2;const dbl=a.plain(a.V.recipe('vanilla').html.replace(/<svg[\s\S]*?<\/svg>/g,''));assert(dbl.includes('800 g')&&dbl.includes('600 g')&&dbl.includes('170–175°F')&&dbl.includes('20 minutes'));
const all=JSON.stringify(a.RECIPES);assert(!/eggnog/i.test(all));assert.equal((all.match(/nutmeg/gi)||[]).length,1,'only the gingerbread note that says it has none');
assert(a.search('pistachio').res.some(r=>r.id==='pistachio'));assert(a.search('strawbery').res.some(r=>r.id==='strawberry'));assert(a.search('nut-free').res.every(r=>!(r.allergens||[]).some(x=>/Pecans|Walnuts|Hazelnuts|Pistachios|Peanuts|Almonds/.test(x))));
console.log(`${complete-2} recipes and ${ideas} flavor ideas match v34 exactly, plus Ice Cream Brûlée and Midnight Mint; ${filled} scaled steps filled.`);
