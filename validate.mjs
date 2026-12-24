/* Package check. v34's version of this file looked for './recipes.js', './app.js' and the PDF in the service worker's
   list and failed, because the live app had moved inline. This one follows what actually loads: every installed file must
   exist and be reachable from the page, and everything the page asks for must be installed or listed as on-demand. */
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {core,fingerprint,root} from './tools/stamp.mjs';
import {loadApp} from './tools/load-app.mjs';
const D=path.join(root,'dist'),read=f=>fs.readFileSync(path.join(D,f),'utf8'),has=f=>fs.existsSync(path.join(D,f)),html=read('index.html'),sw=read('sw.js'),list=core();
for(const f of list)assert(has(f),'installed file is missing: '+f);assert.equal(new Set(list).size,list.length);
const css=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1]),js=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);assert(css.length===8&&js.length===18);
const fonts=css.flatMap(f=>[...read(f).matchAll(/url\((\.\.\/fonts\/[^)]+)\)/g)].map(m=>m[1].replace('../','')));
const code=js.map(read).join('\n'),imgs=[...new Set([...code.matchAll(/pic\('([a-z]+)'\)/g)].map(m=>m[1]).concat(['storefront','tub','team','cart','uniform']))].map(x=>`img/${x}.webp`);assert(!/["(]img\//.test(code),'every photo goes through pic()');assert.deepEqual(fs.readdirSync(path.join(D,'img')).map(f=>'img/'+f).sort(),imgs.sort(),'every photo is used, and every photo used is here');
/* the voice library loads on the first tap, so nothing in index.html names it */
for(const f of ['voice/elevenlabs.js','voice/resample.js'])assert(list.includes(f)&&read('js/voice.js').includes(f)&&!html.includes(f),f);assert(has('voice/LICENSE.txt'));
for(const f of [...css,...js,...fonts,...imgs,'index.html','manifest.webmanifest'])assert(list.includes(f),'used by the page but not installed: '+f);
const lazy=[...sw.match(/const ON_DEMAND=\[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
for(const f of ['audio/recipes/vanilla.mp3','assets/CHURNED_Cookbook.pdf','christmas/audio/christmas-welcome.mp3'])assert(lazy.some(p=>f.startsWith(p)),f+' is not covered on demand');
assert.equal(sw.match(/const VERSION='([^']*)'/)[1],fingerprint(),'dist/ changed: run node tools/stamp.mjs');
const m=JSON.parse(read('manifest.webmanifest'));assert.equal(m.display,'standalone');assert.equal(m.short_name,'Churned');assert.equal(m.start_url,'./');
const size=f=>{const b=fs.readFileSync(path.join(D,f));return b.readUInt32BE(16)+'x'+b.readUInt32BE(20)};for(const i of m.icons)assert.equal(size(i.src),i.sizes);assert.equal(size('icons/churned-cone-180.png'),'180x180');
for(const f of ['index.html','christmas/index.html'])assert(!/(?:href|src)="\/(?!\/)/.test(read(f)),f+' uses a root path and would break in a folder');
assert(!/https?:\/\/(?!www\.w3\.org|ilga\.gov|elevenlabs\.io|churned\.example)/.test(code+css.map(read).join('')),'nothing loads from another site');
/* every in-app link goes somewhere */
const a=loadApp();a.read().gift.opened=true;a.makeMenu('everyday');const seen=new Set(),todo=['home','flavors','brulee','search','business','plan','plan-read','menus','costs','brand','game','plan-team','mine','favorites','journal','lab','shop','about','letter','cert','backup','classics','european','orchard','american','specialties','seasonal','reserve',...a.RECIPES.map(r=>'r-'+r.id)];
while(todo.length){const h=todo.pop();if(seen.has(h))continue;seen.add(h);const v=a.viewFor(h),t=(v.top||'')+v.html;assert(!t.includes('This page melted away'),'dead link #'+h);for(const x of t.matchAll(/href="#([^"]+)"/g))todo.push(x[1])}
const words=code+html;assert(!/Standard batch|Skip to cookbook|Play the recipe|eggnog|game of life/i.test(words));assert(!/\.autoplay|autoplay[ =>]/.test(words));
console.log(`PASS: ${list.length} installed files, ${lazy.length} on-demand folders, icons, ${seen.size} linked pages, no dead links, nothing external.`);
