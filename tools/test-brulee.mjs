/* Ice Cream Brûlée: the same custard as the ice cream, our own raspberry sauce, and nothing left over from an ice cream machine. */
import assert from 'node:assert/strict';import {loadApp} from './load-app.mjs';
const a=loadApp(),by=id=>a.RECIPES.find(r=>r.id===id),b=by('brulee'),amt=(r,id)=>{const i=a.ingList(r).find(x=>x.id===id);return i&&i.amt+' '+i.unit},words=h=>a.plain(h.replace(/<svg[\s\S]*?<\/svg>/g,' ')).replace(/\s+/g,' ');
const st=a.N();st.gift.opened=st.gift.done=true;a.use(st);
/* the custard is vanilla's, gram for gram, plus one strip of orange; the sauce is Raspberry Ripple's */
for(const k of ['cream','milk','sugar','yolks','salt','bean'])assert.equal(amt(b,k),amt(by('vanilla'),k),k+' differs from the ice cream');
for(const k of ['rasp','rsugar','rlemon'])assert.equal(amt(b,k),amt(by('raspberry'),k),k+' differs from Raspberry Ripple');
assert.equal(a.ingList(b).filter(i=>/orange/i.test(i.name)).length,1);assert.equal(amt(b,'zest'),'1 strip');assert(b.steps[0].x.includes('{w:130}')&&by('raspberry').steps[0].x.includes('{w:130}'));
/* ramekins, cherries and raspberries scale together */
for(const [f,n] of [[.5,2],[1,4],[2,8],[4,16]]){assert.equal(a.yieldTxt(b,f),n+' ramekins');const t=b.steps.map(s=>a.plain(a.fill(s.x,b,f))).join(' ');assert(t.includes(`set ${n} ten-ounce ramekins`)&&t.includes(`Pat ${n} maraschino cherries and ${n} raspberries`));assert(!/[{}]/.test(t))}
assert(a.plain(a.fill(b.steps[1].x,b,2)).includes('2 strips of orange zest')&&a.plain(a.fill(b.steps[1].x,b,1)).includes('1 strip of orange zest'));
/* the size Jordan bought: nothing she reads while cooking still says four ounces, and the cost is split four ways */
for(const t of [words(a.V.recipe('brulee').html).replace(/Using 4-ounce ramekins instead\?.*?8 raspberries\./,''),b.steps.map(s=>s.x).join(' ')])assert.doesNotMatch(t,/four-ounce|4-ounce|Eight|30–40/);assert.equal(a.batchCost(b).per,a.batchCost(b).total/4);assert.equal(a.batchCost(by('vanilla')).per,a.batchCost(by('vanilla')).total/8);
/* the numbers that keep it safe and set */
const all=b.steps.map(s=>s.x+' '+(s.warn||'')).join(' ');for(const must of ['300°F','170–175°F','50–60 minutes','Start checking at 45','about three-quarters full','about 1 hour','at least 4 hours','up to 2 days','about 2 inches away','Don’t put it back on the stove','Melted sugar burns skin badly','halfway up the ramekins'])assert(all.includes(must),'missing: '+must);
/* no machine talk anywhere she cooks from */
const machine=/ice cream maker|max(imum)? fill line|soft.serve|freezer.bowl|churn in|ice-water/i,page=words(a.V.recipe('brulee').html);assert.doesNotMatch(page,machine);assert.match(page,/4 ?ramekins/);assert.match(page,/Four 10-ounce ramekins/);assert.match(page,/Experimental formulation/);assert.doesNotMatch(a.recipeText(b,1),/fill line/);
a.startSession('brulee');const N=a.cookSteps(b).length;assert.equal(N,15);for(let i=0;i<N;i++){a.read().session.i=i;const h=a.V.cook('brulee').html,t=words(h);assert.doesNotMatch(t,machine,'step '+i);assert.match(h,/sc-|class="cr"/)}
const step=t=>{a.read().session.i=a.cookSteps(b).findIndex(s=>s.t===t);return a.V.cook('brulee').html};
assert(words(step('Make the glass')).indexOf('Melted sugar burns')<words(step('Make the glass')).indexOf('Torch from'),'the warning comes before the torch');assert.match(step('Bake'),/The middle jiggles/);assert.match(step('Bake'),/Start 45-minute timer/);assert.match(step('Chill'),/Start 4-hour timer/);assert.match(step('Chill'),/Your place is saved/);
/* three taps, then record it */
a.read().session.i=N-1;let end=a.V.cook('brulee').html;assert.match(end,/data-act="crack"/);assert.match(end,/Now crack it\./);a.read().session.cherry=true;end=a.V.cook('brulee').html;assert.match(end,/data-n="3"/);assert.match(end,/Record this batch/);
/* the section, and every way into it */
const sec=a.viewFor('brulee').html;for(const x of ['Tap the glass.','One custard.','href="#r-vanilla"','href="#r-brulee"','href="#costs-brulee"','data-k="brulee"','Raspberry sauce','slightest hint of orange'])assert(sec.includes(x),x);
for(const h of ['home','flavors','r-vanilla'])assert(/href="#(?:r-)?brulee"/.test(a.viewFor(h).html),h+' has no way in');assert(a.search('brulee').res.some(r=>r.id==='brulee'));assert(a.search('orange raspberry').res[0]);
/* one she makes from the base is still a brûlée, saved and restored */
a.startLab();a.applyTpl('brulee');const d=a.lab().d;d.title='Test Brûlée';assert.equal(d.yieldText,'4 ramekins');const mine=JSON.parse(JSON.stringify(a.labToRecipe()));assert(a.isBru(mine));mine.id='p1';a.read().custom.p1=mine;a.read().custom.p1.status='ready';assert.doesNotMatch(words(a.V.recipe('p1').html),machine);assert(a.equipFor(mine).includes('Kitchen torch'));a.applyTpl('custard');assert.equal(a.lab().d.yieldText,'≈ 1 quart');assert(!a.isBru(a.labToRecipe()));
const copy=JSON.stringify(a.backupObj());a.use(a.N());a.checkBackup(copy);await a.doRestore('merge');assert(a.isBru(a.read().custom.p1));
a.startSession('p1');for(let i=0;i<a.cookSteps(a.read().custom.p1).length;i++){a.read().session.i=i;assert.doesNotMatch(words(a.V.cook('p1').html),/undefined|NaN|\{/)}
console.log('Ice Cream Brûlée passed: same custard as the ice cream, our raspberry sauce, '+N+' guided steps, and it scales.');
