/* Writes a fingerprint of every installed file into sw.js. Run after changing anything in dist/.
   node tools/stamp.mjs                                    after any change
   node tools/stamp.mjs https://yourname.github.io/churned/   also gives text-message previews the full address of the picture */
import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function core(sw=fs.readFileSync(path.join(root,'dist/sw.js'),'utf8')){return [...sw.match(/const CORE=\[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])}
export function fingerprint(){const h=createHash('sha256');for(const f of core())h.update(f).update(fs.readFileSync(path.join(root,'dist',f)));return h.digest('hex').slice(0,12)}
if(process.argv[1]===fileURLToPath(import.meta.url)){const site=process.argv[2];
 if(site){const u=new URL('icons/for-mom.jpg',site.replace(/\/?$/,'/'));if(!/^https?:$/.test(u.protocol))throw Error('Give the full web address, starting with https://');for(const f of ['index.html','christmas/index.html']){const p=path.join(root,'dist',f),s=fs.readFileSync(p,'utf8'),t=s.replace(/(<meta property="og:image" content=")[^"]*(">)/,(_,a,b)=>a+u.href+b);if(!t.includes(u.href))throw Error('No preview picture tag in '+f);fs.writeFileSync(p,t)}console.log('Preview picture: '+u.href)}
 const p=path.join(root,'dist/sw.js'),v=fingerprint();fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/const VERSION='[^']*'/,`const VERSION='${v}'`));console.log('sw.js stamped '+v)}
