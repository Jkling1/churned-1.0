/* Evaluates the recipe database inside v34's index.html and saves it, so later versions can be compared with it. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {root} from './load-app.mjs';
const src=process.argv[2];if(!src)throw Error('Usage: node tools/make-v34-snapshot.mjs path/to/v34/dist/index.html');
const html=fs.readFileSync(src,'utf8'),block=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(x=>x.includes('const RECIPES='));
const c=vm.createContext({});vm.runInContext(block+';globalThis.out={RECIPES,COLLECTIONS,EQUIP,STATUS}',c);
fs.writeFileSync(path.join(root,'tools/v34-recipes.json'),JSON.stringify(c.out,null,1)+'\n');console.log('Saved '+c.out.RECIPES.length+' recipes');
