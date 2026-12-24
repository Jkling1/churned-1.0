/* Packs the whole app (code, lettering, photographs) into one HTML file.
   node tools/bundle.mjs out.html              a complete page
   node tools/bundle.mjs out.html --fragment   page content only, for hosts that add their own <head>
   add --start=brulee                          opens on that page instead of the usual one
   add --fresh                                 starts with the wrapped gift every time it's opened, for showing it to someone */
import fs from 'node:fs';import path from 'node:path';import {root} from './load-app.mjs';
const out=process.argv[2],frag=process.argv.includes('--fragment'),fresh=process.argv.includes('--fresh'),start=(process.argv.find(x=>/^--start=[\w-]+$/.test(x))||'').slice(8);if(!out)throw Error('Usage: node tools/bundle.mjs out.html [--fragment] [--start=page]');
const D=path.join(root,'dist'),read=f=>fs.readFileSync(path.join(D,f),'utf8'),b64=f=>fs.readFileSync(path.join(D,f)).toString('base64'),html=read('index.html');
const css=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>read(m[1])).join('\n').replace(/url\(\.\.\/(fonts\/[^)]+\.woff2)\)/g,(_,f)=>`url(data:font/woff2;base64,${b64(f)})`);
const img=Object.fromEntries(fs.readdirSync(path.join(D,'img')).filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),'data:image/webp;base64,'+b64('img/'+f)]));
const js=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>read(m[1]));
const safe=s=>s.replace(/<\/(script|style)/gi,'<\\/$1').replace(/<!--/g,'<\\!--');
if(/url\(\.\.\//.test(css))throw Error('A stylesheet still points at a separate file');
const body=`<div id="app"><div style="position:fixed;inset:0;background:#A2DAFD"></div></div>\n<script>globalThis.CHURNED_IMG=${JSON.stringify(img)}${start?`;if(!location.hash)history.replaceState(null,'','#${start}')`:''}${fresh?`;try{for(const k of Object.keys(localStorage))if(k.startsWith('churned.'))localStorage.removeItem(k)}catch(e){}try{indexedDB.deleteDatabase('churned')}catch(e){}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}`:''}</script>\n${js.map(x=>`<script>\n${safe(x)}\n</script>`).join('\n')}`;
const page=frag?`<title>Churned for Mom</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="claude:search" content="Churned is a Christmas gift app and home creamery for Mom. It opens like a present, then guides her through her first batch of Madagascar Vanilla Bean ice cream step by step. After that it holds 25 ice cream recipes, a section for Ice Cream Brûlée with its own guided recipe, a recipe laboratory, menu boards, ingredient costs, a batch journal, and a business plan played as a board game called The Road to Opening Day, with a silver ice cream trailer. A voice helper named Bella works in the app itself, not in this preview.">
<style>${css}</style>
${body}
`:html.replace(/<link rel="(?:manifest|preload|stylesheet)"[^>]*>\n?/g,'').replace(/href="(icons\/[^"]+\.png)"/g,(_,f)=>`href="data:image/png;base64,${b64(f)}"`).replace(/<meta property="og:image"[^>]*>/,'').replace('</head>',()=>`<style>${css}</style>\n</head>`).replace(/<div id="app">[\s\S]*<\/script>/,()=>body);
fs.writeFileSync(out,page);console.log(`${path.basename(out)}: ${(page.length/1024).toFixed(0)} KB`);
