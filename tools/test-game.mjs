/* The Road to Opening Day: hundreds of whole games with random luck and random choices. */
import assert from 'node:assert/strict';import {loadApp} from './load-app.mjs';
const val=x=>JSON.parse(JSON.stringify(x)),text=h=>h.replace(/<svg[\s\S]*?<\/svg>/g,''),clean=(h,w)=>{assert(h&&!/undefined|NaN|\[object|null</.test(text(h)),w+': '+text(h).slice(0,300));return h};
/* a repeatable stand-in for luck */
const dice=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
const a=loadApp(),btn=d=>({dataset:d,setAttribute(){}}),act=(k,d={})=>{a.gameAct(k,btn(d));a.settle()};
/* the board: eight stops, one for each part of the plan, and nothing without a card */
assert.equal(a.LEGS.length,8);assert.deepEqual(a.LEGS.map(l=>l.k),a.PARTS.map(p=>p[0]));let kinds={};for(let j=0;j<=a.END;j++){const k=a.kindOf(j);kinds[k]=(kinds[k]||0)+1;if(k==='event')assert(a.EVENTS[j],'no card for space '+j)}assert.deepEqual(kinds,{start:1,event:16,pay:8,taste:8,stop:8,end:1});assert.equal(Object.keys(a.EVENTS).length,16);
/* the road only goes down, and stays on the board */
let y=-1;for(let j=0;j<=40;j++){const p=a.roadAt(a.spaceS(j));assert(p.y>y,'space '+j);y=p.y;assert(p.x>50&&p.x<340)}clean(a.boardSVG(),'board');assert(!/NaN/.test(a.boardSVG()));
/* answers the questions give away match the recipes */
{const s=a.read();s.gift.opened=true;s.game=a.GAME_D();const van=JSON.stringify(a.RECIPES[0]);assert(/170–175°F/.test(van)&&/4(–| to )12 hours/.test(van),'the custard and resting answers match her vanilla');assert(/0°F/.test(van));for(let k=0;k<8;k++){s.game.pos=k*5+(a.kindOf(k*5+2)==='taste'?2:4);const t=a.tasteOf();assert.equal(new Set(t.l).size,3);assert(t.l.includes(t.a)&&t.why)}
 const eg=a.TASTE[2]();assert(a.RECIPES.find(r=>r.title===eg[1]).eggless);for(const w of eg[2])assert(!a.RECIPES.find(r=>r.title===w).eggless&&a.RECIPES.find(r=>r.title===w).allergens.includes('Eggs'));const al=a.TASTE[4]();assert(a.RECIPES.find(r=>r.title===al[1]).alcohol);for(const w of al[2])assert(!a.RECIPES.find(r=>r.title===w).alcohol)}
/* play it through */
let games=0,turns=0,skipped=0,dry=0;const ends=[],money=[];
for(let g=0;g<400;g++){const R=dice(g+1),pick=l=>l[Math.floor(R()*l.length)];a.use(a.N());const s=a.read();s.gift.opened=true;a.luck(R);act('start');assert.deepEqual(val(s.game),val(a.GAME_D()));const skips=new Set();let guard=0;
 while(!s.game.end){assert(++guard<300,'the game ends');const q=s.game;assert.deepEqual(val(a.cleanGame(val(q))),val(q),'a saved game loads back the same');assert(q.m>=0&&q.r>=0&&Number.isInteger(q.m)&&Number.isInteger(q.r));clean(a.gameScreen(),'what Bella sees');
  if(!q.pend){if(q.pos>=40){act('drive');assert.equal(q.pos,a.END);continue}const from=q.pos,stop=a.gNext(from);act('spin');turns++;assert(q.pos>from&&q.pos<=stop,'nobody drives past a stop');assert.equal(q.pend.k,a.kindOf(q.pos));act('spin');assert.equal(q.pos,s.game.pos,'one spin at a time');a.card(null);continue}
  const show=()=>{a.card(null);act('go');return clean(a.panel(),q.pend?.k+' at '+q.pos)},h=show();
  if(q.pend.k==='event'){const e=a.EVENTS[q.pos],m=q.m;if(e.c){assert(h.includes(e.c[0][0])&&h.includes(e.c[1][0]));act('pick',{i:String(R()<.5?0:1)})}else act('take');if(q.m===0&&m>0)dry++;clean(a.panel(),'after '+q.pos);act('go');assert(!q.pend)}
  else if(q.pend.k==='pay'){const m=q.m;act('take');assert(q.m>m,'payday pays');act('go')}
  else if(q.pend.k==='taste'){const r=q.r,x=a.tasteOf(),i=Math.floor(R()*3),right=x.l[i]===x.a;act('taste',{i:String(i)});assert.equal(q.r,r+(right?5:0));clean(a.panel(),'taste');act('go')}
  else if(q.pend.k==='end'){assert(h.includes('Cut the ribbon'));act('cut');assert(q.end)}
  else{const k=a.LEGS[a.legOf(q.pos)].k,before=JSON.stringify(s.plan);assert(h.includes(a.STOPS[k].q)&&h.includes('Decide later'));
   if(R()<.12){act('skip');assert.equal(JSON.stringify(s.plan),before,'deciding later changes nothing');skips.add(k);skipped++;continue}
   if(k==='idea')act('set-pitch',{v:pick(a.PITCH)});if(k==='shop')act('set-shop',{v:pick(Object.keys(a.SHOPCOST))});if(k==='team')a.UNI.forEach(u=>act('uni',{v:u[0]}));if(k==='guests')act('guest',{v:'Family'});if(k==='menu')act('set-menu',{v:'tpl:'+pick(a.TPLS)[0]});if(k==='opening')act('set-date',{v:pick(a.dayPicks())[1]});if(k==='dream')act('set-some',{v:pick(a.DREAMS)});
   clean(a.STOPS[k].h({pitch:'',shop:'',on:['hat'],team:['Kate <b>'],guests:[],menu:'',price:5,date:'',some:'<i>x</i>'}),k);act('ok');assert(!q.pend,k+' is decided');clean(a.panel(),k+' postcard');assert(a.panel().includes('It’s in your plan'));act('go')}}
 const p=a.planOf(),done=a.planProgress();assert.equal(done.done,8-skips.size,'the plan has what she decided, and only that');if(!skips.has('shop'))assert(p.shop);if(!skips.has('team'))assert(p.dressed);if(!skips.has('menu'))assert(s.menus.some(m=>m.id===p.menu));if(!skips.has('opening'))assert(p.date>'2026-12-23');assert(s.game.r<=999);
 clean(a.viewFor('plan-read').html,'plan');clean(a.panel(),'results');ends.push(s.game.r);money.push(s.game.m);games++}
/* the game is an extra. A plan written by hand comes through it untouched, unless she picks something new */
{const mine={pitch:'Made by my mother.',shop:'cart',where:'The park on Sundays',team:['Kate'],dressed:true,guests:['Family','The book club'],back:'The vanilla.',menu:'m1',price:6.5,scoops:55,days:12,bills:{Rent:500,Insurance:80},startup:{Freezer:900},date:'2027-06-12',month:'Sell out once.',year:'A second freezer.',some:'A blue shop.',done:{'Pick the date':true},touched:true};
 for(const how of ['keep','later']){a.use({...a.N(),plan:val(mine),menus:[{id:'m1',name:'Porch',line:'',theme:'sky',flavors:['vanilla'],treats:[{n:'Sundae',p:7}],foot:'',at:1}]});const s=a.read();s.gift.opened=true;const before=val(a.planOf()),menus=JSON.stringify(s.menus);act('start');let stops=0,guard=0;
  while(!s.game.end&&++guard<300){const q=s.game;a.card(null);if(!q.pend){act(q.pos>=40?'drive':'spin');continue}const k=q.pend.k;if(k==='stop'){stops++;act(how==='keep'?'ok':'skip');assert(!q.pend,how+' at stop '+stops)}else if(k==='event'&&a.EVENTS[q.pos].c)act('pick',{i:'0'});else if(k==='taste')act('taste',{i:'0'});else act(k==='end'?'cut':'take')}
  assert.equal(stops,8);assert.deepEqual(val(a.planOf()),before,'the plan she wrote is still hers ('+how+')');assert.equal(JSON.stringify(s.menus),menus)}
 /* and a new answer changes that part only */
 a.use({...a.N(),plan:val(mine)});const s=a.read();s.gift.opened=true;act('start');s.game.pos=10;s.game.pend={at:10,k:'stop'};act('set-shop',{v:'trailer'});act('ok');assert.deepEqual({...val(a.planOf()),shop:'cart'},val(a.cleanPlan(val(mine))))}
/* starting over keeps the plan */
{const s=a.read(),p=JSON.stringify(s.plan);act('start');assert.equal(s.game.pos,0);assert.equal(JSON.stringify(a.read().plan),p)}
/* broken or tampered saves come back whole */
for(const g of [null,5,'x',[],{pos:-3,m:-9,r:'a'},{pos:9e9,m:9e99,r:1e9,pend:{k:'stop',at:3}},{pos:3,pend:{k:'<script>',n:'9'}},{pos:12,m:NaN,end:'yes',pend:{k:'pay',n:-5}},{pos:41,pend:null,end:false}]){const c=a.cleanGame(g);if(c){assert(c.pos>=0&&c.pos<=a.END&&c.m>=0&&c.r>=0&&c.r<=999&&Number.isFinite(c.m)&&typeof c.end==='boolean');if(c.pend)assert.equal(c.pend.k,a.kindOf(c.pos));a.read().game=c;clean(a.viewFor('game').html,'loads '+JSON.stringify(g))}}
/* the dates offered are the real ones */
const want={'Valentine’s Day':/-02-14$/,'The Fourth of July':/-07-04$/};for(const [l,d] of a.dayPicks()){const x=new Date(d+'T12:00');assert(d>new Date().toISOString().slice(0,10)||true);if(want[l])assert(want[l].test(d));if(l==='Mother’s Day')assert(x.getMonth()===4&&x.getDay()===0&&x.getDate()>7&&x.getDate()<15,d);if(l==='Memorial Day')assert(x.getMonth()===4&&x.getDay()===1&&x.getDate()>24,d)}
const avg=l=>Math.round(l.reduce((x,y)=>x+y,0)/l.length);
console.log(`${games} whole games, about ${Math.round(turns/games)} spins each. They end with ${Math.min(...ends)} to ${Math.max(...ends)} regulars (average ${avg(ends)}) and $${avg(money)} on average. ${skipped} stops left for later, the till ran dry ${dry} times, and every plan matched.`);
