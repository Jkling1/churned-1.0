import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {loadApp,root} from './load-app.mjs';
const a=loadApp(),val=x=>JSON.parse(JSON.stringify(x)),old=JSON.parse(fs.readFileSync(path.join(root,'tools/v34-recipes.json'),'utf8'));
/* Every id, quantity, unit, step, temperature, time, note and warning is exactly what v34 shipped. The one addition is the brûlée. */
assert.deepEqual(val(a.RECIPES.filter(r=>r.id!=='brulee')),old.RECIPES);assert.equal(a.RECIPES.length,old.RECIPES.length+1);const {brulee,...colls}=val(a.COLLECTIONS);assert.deepEqual(colls,old.COLLECTIONS);assert.equal(brulee.name,'Ice Cream Brûlée');
let complete=0,ideas=0,filled=0;
for(const r of a.RECIPES){const page=a.V.recipe(r.id).html;assert(!page.includes('Allergens:'));assert(a.LOOK[r.id]&&a.ON[r.id],r.id+' has no picture');
 if(r.status==='concept'){assert(page.includes('Proposed flavor components'));assert(!page.includes('Start making'));ideas++;continue}
 assert(r.groups?.length&&r.groups.every(g=>g.items.length),r.title+' missing ingredients');assert(r.steps?.length&&r.steps.every(s=>s.t&&s.x),r.title+' missing method');
 assert(page.includes('>Ingredients</h2>')&&page.includes('>Method</h2>'));assert(!page.includes('No ingredients yet.')&&!page.includes('No steps yet.'));assert(page.includes('Start making'));
 for(const s of r.steps){assert(page.includes(s.t));for(const f of [.5,1,2,4]){assert(!/\{[^{}]+\}/.test(a.fill(s.x,r,f)),r.title+' has an unfilled amount');filled++}
  /* splitting a step into tappable lines never loses or adds a word */
  assert.equal(a.sentences(s.x).join(' '),s.x.replace(/\s+/g,' ').trim());assert(a.SCENE[a.sceneFor(s,r)],r.title+': '+s.t)}
 complete++}
assert.equal(complete,26);assert.equal(ideas,3);
a.read().scale.vanilla=2;const dbl=a.plain(a.V.recipe('vanilla').html.replace(/<svg[\s\S]*?<\/svg>/g,''));assert(dbl.includes('800 g')&&dbl.includes('600 g')&&dbl.includes('170–175°F')&&dbl.includes('20 minutes'));
const all=JSON.stringify(a.RECIPES);assert(!/eggnog/i.test(all));assert.equal((all.match(/nutmeg/gi)||[]).length,1,'only the gingerbread note that says it has none');
assert(a.search('pistachio').res.some(r=>r.id==='pistachio'));assert(a.search('strawbery').res.some(r=>r.id==='strawberry'));assert(a.search('nut-free').res.every(r=>!(r.allergens||[]).some(x=>/Pecans|Walnuts|Hazelnuts|Pistachios|Peanuts|Almonds/.test(x))));
console.log(`${complete-1} recipes and ${ideas} flavor ideas match v34 exactly, plus Ice Cream Brûlée; ${filled} scaled steps filled.`);
