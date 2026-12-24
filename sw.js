'use strict';
/* Offline copy of Churned. VERSION is a fingerprint of every file below; run `node tools/stamp.mjs` after any change
   so phones that already have Churned pick up the new one. Paths are relative, so it works at a domain root or in a folder. */
const VERSION='59fbea2c4a31';
const CACHE='churned-'+VERSION;
const CORE=[
 'index.html','manifest.webmanifest',
 'css/churned.css','css/scenes.css','css/gift.css','css/guide.css','css/business.css','css/brulee.css','css/voice.css','css/game.css',
 'js/recipes.js','js/legacy-data.js','js/recipe-voices.js','js/art.js','js/scenes.js','js/core.js','js/sounds.js','js/gift.js','js/guide.js','js/pages.js','js/organize.js','js/business.js','js/brulee.js','js/steps.js','js/gameart.js','js/game.js','js/voice.js','js/app.js',
 'voice/elevenlabs.js','voice/resample.js',
 'fonts/fredoka.woff2','fonts/nunito.woff2',
 'img/storefront.webp','img/pint.webp','img/tub.webp','img/team.webp','img/trailer.webp','img/cart.webp','img/inside.webp','img/uniform.webp',
 'icons/churned-cone-180.png','icons/cone-192.png','icons/cone-512.png','icons/cone-mask-512.png',
 'christmas/index.html'
];
/* Big optional files are kept only after she has used them once. */
const ON_DEMAND=['audio/','christmas/audio/','assets/'];
const SCOPE=new URL(self.registration.scope),at=n=>new URL(n,SCOPE).href;
const known=new Set(CORE.map(at)),lazy=ON_DEMAND.map(n=>new URL(n,SCOPE).pathname);
const pages=new Map([[SCOPE.pathname,'index.html'],[new URL('index.html',SCOPE).pathname,'index.html'],[new URL('christmas/',SCOPE).pathname,'christmas/index.html'],[new URL('christmas/index.html',SCOPE).pathname,'christmas/index.html']]);
const valid=(r,html=false)=>r.ok&&!r.redirected&&(r.headers.get('Content-Type')||'').includes('text/html')===html;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);
 try{await Promise.all(CORE.map(async f=>{const r=await fetch(at(f),{cache:'reload'});if(!valid(r,f.endsWith('.html')))throw new Error('Invalid asset: '+f);await c.put(at(f),r)}))}
 catch(err){await caches.delete(CACHE);throw err}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('churned-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==SCOPE.origin||q.headers.has('range'))return;
 if(q.mode==='navigate'&&pages.has(u.pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(at(pages.get(u.pathname)));if(hit)return hit;return fetch(q)})());return}
 const isLazy=lazy.some(p=>u.pathname.startsWith(p));if(!known.has(u.href)&&!isLazy)return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(q);if(hit)return hit;const r=await fetch(q);if(r.status===200&&valid(r))await c.put(q,r.clone());return r})())});
