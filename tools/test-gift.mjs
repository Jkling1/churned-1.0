import assert from 'node:assert/strict';import {loadApp,read} from './load-app.mjs';
const a=loadApp(),pages=[1,2,3,4,5,6].map(n=>a.GIFT[n]()),all=pages.join('\n');
/* Jordan's words, in order */
for(const t of ['Merry','I made you something, and I’m so excited for you to finally see it.','Swipe the ribbon or tap the box.','Welcome to','I made you your own little creamery.','Meet the owner','Founding Owner and Executive Ice Cream Maker','Congratulations, Mom!','Get creative, experiment with new flavors, and make something delicious.','Create something special. The possibilities are endless.','Love, Jordan.','Let’s get churning!','Quality in.','Extraordinary out.','To turn the finest ingredients into extraordinary homemade ice cream','Madagascar Vanilla Bean','Simply extraordinary.','one step at a time','Start making'])assert(all.includes(t),'missing: '+t);
for(const bad of [/Skip to cookbook/i,/Play the recipe/i,/Standard batch/i,/autoplay/i,/Dark Chocolate/,/<audio/])assert.doesNotMatch(all,bad);
assert.match(pages[0],/aria-label="Unwrap your gift"/);assert.equal((pages[5].match(/data-act="begin"/g)||[]).length,1);
assert(!pages[0].includes('Listen to Jordan'));a.EXTRAS.hello=true;assert(a.GIFT[1]().includes('Listen to Jordan'));
/* the letter is word for word v34's */
for(const t of ['No investors. No employees. No business plan. Just a freezer, a little imagination, and an uncompromising appreciation for really good ice cream.','Merry Christmas, Mom.','Made with love, especially for you.'])assert(a.LETTER.includes(t));
/* launch: gift first, never forced again, back to a warm stove, home otherwise */
const start=(s,hash='')=>{const x=loadApp({},hash);const d=x.N();Object.assign(d,s);x.use(d);x.launch();return x.location.hash};
assert.equal(start({}),'#gift');assert.equal(start({gift:{page:3,opened:false}}),'#gift');assert.equal(start({gift:{page:6,opened:true,done:true}}),'#home');assert.equal(start({gift:{opened:true}},'#home'),'#home');assert.equal(start({},'#r-vanilla'),'#r-vanilla');
const ss=(i,at)=>({rid:'vanilla',f:1,i,ok:{},acts:{},quickDone:{0:true},at});
assert.equal(start({gift:{opened:true},session:ss(6,Date.now()-6e4)}),'#quick-vanilla');assert.equal(start({gift:{opened:true},session:ss(6,Date.now()-864e5)}),'#home');assert.equal(start({gift:{opened:true},session:ss(9,Date.now()-6e4)}),'#home','a base resting in the fridge opens at home');
/* who has already had the gift: v34's Christmas flag decides, not the short welcome in earlier builds */
const was={v:1,onb:true,fav:['vanilla'],batches:[{id:'b',n:1,rid:'vanilla'}],custom:{}},F='churned.christmas.2026.';
const gift=(store,over,s=was)=>{const x=loadApp(store),m=x.migrate(JSON.parse(JSON.stringify(s)),over);assert.equal(m.batches.length,s.batches.length);assert.deepEqual([...m.fav],s.fav);return [m.gift.opened,m.gift.done]};
assert.deepEqual(gift({[F+'opened']:'1'},false),[true,true],'opened v34 and recorded a batch');
assert.deepEqual(gift({[F+'opened']:'1'},false,{...was,batches:[]}),[true,false],'opened v34, still on the first batch');
assert.deepEqual(gift({[F+'finished']:'1'},false,{...was,batches:[]}),[true,true],'finished v34');
assert.deepEqual(gift({},false),[false,false],'an earlier build was tried out before Christmas: the surprise still plays');
assert.deepEqual(gift({},true),[true,true],'the day after Christmas nobody is sent back through it');
assert.deepEqual(gift({},false,{...was,onb:false}),[false,false]);
/* the sign must not depend on 3D: WebKit, the engine behind Safari, showed its back face as a mirrored "Open" */
assert.doesNotMatch(read('css/gift.css'),/backface-visibility|preserve-3d|rotateY/);
/* swipe distance, cancel, tap, reduced motion */
const src=read('js/gift.js');assert.match(src,/const PULL=32/);assert.match(src,/pointercancel',e=>end\(e,true\)/);assert.match(src,/p\.addEventListener\('click'/);assert.match(src,/REDUCED\(\)\?0:1500/);
console.log('Gift pages, launch rules and day-after behavior passed.');
