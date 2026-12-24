import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {loadApp,read,root} from './load-app.mjs';
const a=loadApp(),clips=a.CHURNED_RECIPE_VOICES,file=f=>path.join(root,'dist',f);assert.equal(Object.keys(clips).length,25);
let have=0;for(const r of a.RECIPES){const id=r.id,page=()=>a.V.recipe(id).html;a.read().scale={};
 if(r.status==='concept'){assert(!Object.hasOwn(clips,id));assert(!page().includes('data-act="readmethod"'));continue}
 /* the brûlée was never recorded, so it always uses the phone's voice */
 if(id==='brulee'||id==='midnight'){assert(!Object.hasOwn(clips,id));a.EXTRAS.voices=true;assert(page().includes('Read method aloud')&&!page().includes('Listen to method'));a.EXTRAS.voices=false;continue}
 assert.equal(clips[id],'audio/recipes/'+id+'.mp3');if(fs.existsSync(file(clips[id]))){assert(fs.statSync(file(clips[id])).size>10000,clips[id]+' looks like a placeholder');have++}
 /* without the recordings the phone reads it; with them, only a full batch uses the clip, because the clip says full-batch amounts */
 a.EXTRAS.voices=false;assert(page().includes('Read method aloud')&&!page().includes('Listen to method'));
 a.EXTRAS.voices=true;assert(page().includes('Listen to method'));a.read().scale[id]=2;assert(page().includes('Read method aloud')&&!page().includes('Listen to method'));a.EXTRAS.voices=false}
a.EXTRAS.voices=true;assert(a.V.about().html.includes('AI-generated voice'));a.EXTRAS.voices=false;
const w=file('christmas/audio/christmas-welcome.mp3');if(fs.existsSync(w))assert(fs.statSync(w).size>10000);
/* sound only ever starts from a tap */
const src=['core','sounds','steps','gift','guide','pages','business','brulee','gameart','game','voice','app'].map(f=>read('js/'+f+'.js')).join('\n');assert(!/<audio|autoplay/.test(src));assert.equal((src.match(/new Audio\(/g)||[]).length,2);
/* the little sounds are made on the phone, and there is an off switch in both places */
assert(!/https?:|\.mp3|setInterval/.test(read('js/sounds.js')));for(const k of ['tap','check','done','sprinkle','yay','bell','unwrap','smash'])assert.equal(typeof a.SOUNDS[k],'function');assert(a.V.about().html.includes('data-pref="sound"')&&read('js/guide.js').includes('data-pref="sound"'));
console.log(`Audio rules passed. ${have===25?'All 25 recordings are here':have?have+' of 25 recordings are here':'The 25 recordings are not in this package, so the phone’s own voice reads the method'}.`);
