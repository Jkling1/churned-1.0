/* Churned engine: storage, old-data import, scaling, shopping maths, timers, dialogs.
   Carried over from v34 and extended for the gift, business plan and menus. */
/* ============ utilities ============ */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>(p||'')+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const pad2=n=>String(n).padStart(2,'0');
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const fmtDate=s=>{if(!s)return '';const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'})};
const EMBED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const STANDALONE=(()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}})();
const REDUCED=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
const SMALLWORDS=n=>['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]??String(n);
const money=n=>{n=+n||0;const a=Math.abs(n);return (n<0?'−':'')+'$'+(a>=1000?Math.round(a).toLocaleString('en-US'):a%1===0?String(a):a.toFixed(2))};
const clock=t=>new Date(t).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const dayWord=t=>{const d=new Date(t),n=new Date(),x=(new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5;return x===0?'today':x===1?'tomorrow':x===-1?'yesterday':d.toLocaleDateString([], {weekday:'long'})};

const P='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const ic=d=>P+d+'</svg>';
const I={
 scoop:ic('<path d="M7 11a5 5 0 0 1 10 0"/><path d="M6 11h12l-6 10z"/>'),
 star:ic('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
 starF:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 gem:ic('<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 18 3-18"/>'),
 book:ic('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>'),
 search:ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
 bag:ic('<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
 more:ic('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),
 back:ic('<path d="m15 5-7 7 7 7"/>'),
 heart:ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
 heartF:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 close:ic('<path d="M6 6l12 12M18 6 6 18"/>'),
 timer:ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>'),
 plus:ic('<path d="M12 5v14M5 12h14"/>'),
 up:ic('<path d="m6 15 6-6 6 6"/>'),down:ic('<path d="m6 9 6 6 6-6"/>'),
 trash:ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
 check:ic('<path d="m5 12 5 5 9-10"/>'),
 share:ic('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>'),
 print:ic('<path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><path d="M7 14h10v7H7z"/>'),
 copy:ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>'),
 edit:ic('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
 play:ic('<path d="M7 4v16l13-8z"/>'),pause:ic('<path d="M8 4v16M16 4v16"/>'),reset:ic('<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/>'),
 sun:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'),
 flask:ic('<path d="M9 3h6M10 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3"/><path d="M7 15h10"/>'),
 cert:ic('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 9h8M8 12h5"/><path d="M15 17l-1 4 2.5-1.5L19 21l-1-4"/>'),
 letter:ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
 info:ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
 save:ic('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 19h14"/>'),
 phone:ic('<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>'),
 cam:ic('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
 therm:ic('<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>'),
 warn:ic('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>')
,
 shop:ic('<path d="M4 10v9a1.500 1.500 0 0 0 1.500 1.500h13A1.500 1.500 0 0 0 20 19v-9"/><path d="M3 9.500 5 4h14l2 5.500a3 3 0 0 1-6 .200 3 3 0 0 1-6 0 3 3 0 0 1-6-.200z"/><path d="M9.500 20.500V15h5v5.500"/>'),
 cone:ic('<path d="M6.200 11.500a5.900 5.900 0 1 1 11.600 0"/><path d="M5.500 11.500h13L12 21.500z"/>'),
 work:ic('<rect x="3" y="7.500" width="18" height="12.500" rx="3"/><path d="M8.500 7.500V6a2.500 2.500 0 0 1 2.500-2.500h2A2.500 2.500 0 0 1 15.500 6v1.500M3 12.500h18M12 11.500v2"/>'),
 voice:ic('<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a7.800 7.800 0 0 1 0 11"/>'),
 bell:ic('<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15z"/><path d="M10 21h4"/>'),
 menu:ic('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3.500"/>'),
 coin:ic('<circle cx="12" cy="12" r="9"/><path d="M14.800 9.200c-.500-1-1.500-1.500-2.800-1.500-1.600 0-2.800.800-2.800 2.100 0 2.900 5.800 1.400 5.800 4.300 0 1.300-1.300 2.200-3 2.200-1.500 0-2.700-.700-3.100-1.800M12 6v1.700M12 16.300V18"/>'),
 next:ic('<path d="m9 5 7 7-7 7"/>'),list:ic('<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>'),
 gift:ic('<rect x="4" y="11" width="16" height="9.500" rx="1.500"/><path d="M3 7.500h18V11H3zM12 7.500v13M12 7.500C9 7.500 7 6.500 7 5a2 2 0 0 1 2.200-2C11 3 12 5 12 7.500zm0 0c3 0 5-1 5-2.500A2 2 0 0 0 14.800 3C13 3 12 5 12 7.500z"/>'),
 bru:ic('<ellipse cx="12" cy="10" rx="9" ry="3.500"/><path d="m3 10.500 1.700 7.300c.300 1.500 3.300 2.700 7.300 2.700s7-1.200 7.300-2.700l1.700-7.300M10.500 13.200l1.300-2.400 3.200-1.300"/>'),
 road:ic('<path d="M8.500 3 4 21M15.500 3 20 21M12 4v2.500M12 10.500v3M12 17.500V20"/>'),
 minus:ic('<path d="M5 12h14"/>'),undo:ic('<path d="M8 5 4 9l4 4"/><path d="M4 9h10a6 6 0 0 1 0 12h-4"/>')
};
const icon=(name,size=24)=>I[name].replace('width="24" height="24"',`width="${size}" height="${size}"`);

/* ============ persistence (IndexedDB + localStorage mirror) ============ */
/* Who the shop belongs to. The gift pages are from Jordan, so those still say Mom. */
const OWNER='Shawn';
const KEY='churned.state.v1';
const OPENED='churned.christmas.2026.opened', FINISHED='churned.christmas.2026.finished';
const DEF=()=>({v:1,onb:false,fav:[],recent:[],custom:{},batches:[],checks:{},scale:{},shop:{items:[],checked:{},srcs:{}},session:null,parked:{},timers:[],tested:[],prefs:{c:true,tip:false,notif:false,chime:false},founding:null,
 gift:{page:0,opened:false,done:false},sig:null,org:null,menus:[],plan:null,game:null,prices:{},made:{}});
let S=DEF(), mem=false;
const idb={db:null,
 open(){return new Promise((res,rej)=>{try{const r=indexedDB.open('churned',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))}catch(e){rej(e)}})},
 get(k){return new Promise((res,rej)=>{try{const q=this.db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}})},
 set(k,v){return new Promise((res,rej)=>{try{const t=this.db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)}catch(e){rej(e)}})}};
const flag=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)==='1';if(v)localStorage.setItem(k,'1');else localStorage.removeItem(k)}catch(e){}return !!v};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
/* v34's own rule: its Christmas flag is what says the gift was opened. The short welcome in earlier builds only counts once
   Christmas Day is over, so a phone somebody tested on still gets the surprise. Nothing saved is touched either way. */
const christmasOver=()=>Date.now()>=new Date(2026,11,26).getTime();
function migrate(o,over=christmasOver()){const d=DEF();if(!o||typeof o!=='object')return d;const had=!!o.gift;
 const m=Object.assign(d,o);m.shop=Object.assign(DEF().shop,o.shop||{});m.prefs=Object.assign(DEF().prefs,o.prefs||{});m.gift=Object.assign(DEF().gift,o.gift||{});
 m.parked=obj(o.parked);m.prices=obj(o.prices);m.made=obj(o.made);m.menus=Array.isArray(o.menus)?o.menus:[];m.plan=o.plan&&typeof o.plan==='object'?o.plan:null;m.game=cleanGame(o.game);m.org=cleanOrg(o.org);
 if(!had&&(flag(OPENED)||flag(FINISHED)||(o.onb&&over))){m.gift.opened=true;m.gift.done=flag(FINISHED)||(m.batches||[]).length>0}
 m.v=1;return m}
async function load(){
 let a=null,b=null;
 try{await Promise.race([idb.open(),new Promise((_,r)=>setTimeout(()=>r(new Error('slow')),2500))]);a=await idb.get('state')}catch(e){}
 try{const t=localStorage.getItem(KEY);if(t)b=JSON.parse(t)}catch(e){}
 let pick=(a&&b)?((a.savedAt||0)>=(b.savedAt||0)?a:b):(a||b);
 if(!pick){try{const old=localStorage.getItem(OLD_KEY);if(old){pick=legacyState(JSON.parse(old));delete pick.gift;S=migrate(pick);pick=S;flush();}}catch(e){console.warn('Could not import previous Churned data',e);}}
 if(!idb.db&&!b){try{localStorage.setItem('churned.probe','1')}catch(e){mem=true}}
 S=migrate(pick);
 /* whatever she was in the middle of writing */
 const w=obj(S.wip),x=obj(w.bf),y=obj(w.lab);if(typeof x.rid==='string'){x.sub=obj(x.sub);x.photos=Array.isArray(x.photos)?x.photos:[];BF=x}if(y.d&&Array.isArray(y.d.rows)&&Array.isArray(y.d.steps)&&(!y.id||S.custom[y.id]))LAB=y;
}
let saveT=null;
function save(){clearTimeout(saveT);saveT=setTimeout(flush,250)}
function flush(){clearTimeout(saveT);S.savedAt=Date.now();S.wip=BF||LAB?{bf:BF,lab:LAB}:null;
 if(idb.db)idb.set('state',S).catch(()=>{});
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){ /* photos may exceed quota; IndexedDB keeps the full copy */ }}

/* Keep old links, backups and on-device records when switching layouts. */
const OLD_KEY='churned.creamery.v1';
const LEGACY_IDS=Object.freeze({
'madagascar-vanilla-bean':'vanilla','dark-chocolate':'chocolate','strawberries-cream':'strawberry',
'mint-chocolate-chip':'mint','cookies-cream':'cookies','sicilian-pistachio':'pistachio',
'piedmont-hazelnut':'hazelnut','espresso-cream':'espresso','salted-caramel':'caramel',
'chocolate-hazelnut-stracciatella':'stracciatella','black-cherry-chocolate-chunk':'cherry',
'raspberry-ripple':'raspberry','blueberry-cheesecake':'blueberry','lemon-cream':'lemon',
'peaches-vanilla':'peach','brown-butter-pecan':'pecan','vermont-maple-walnut':'maple',
'peanut-butter-cup':'pbcup','toasted-coconut':'coconut','honey-lavender':'lavender',
'orange-vanilla-bean':'orange','bourbon-banana-brulée':'banana','divine-key-lime':'keylime',
'crimson-tide':'scarlet','polynesian-reserve':'polynesian','midnight-mint':'midnight'
});
const legacyId=id=>Object.hasOwn(LEGACY_IDS,id)?LEGACY_IDS[id]:String(id||'');
function oldHash(raw){
 const [path,query]=raw.replace(/^#/,'').split('?');
 if(!path.startsWith('/'))return raw;
 const [k,i]=path.slice(1).split('/');
 let id=i;try{id=decodeURIComponent(i||'')}catch{}
 if(k==='recipe'||k==='cook')return '#'+(k==='recipe'?'r':'cook')+'-'+legacyId(id);
 if(k==='builder')return id?'#lab-'+legacyId(id):'#lab';
 if(k==='search'&&query)Q=new URLSearchParams(query).get('q')||'';
 return '#'+({classics:'classics',reserve:'reserve',studio:'mine',saved:'favorites',
 shopping:'shop',creamery:'about',search:'search'}[k]||'home');
}
function legacyState(o){
 const d=DEF();d.onb=true;
 const safeID=x=>typeof x==='string'&&/^[\w-]{1,90}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
 const text=(x,max=20000)=>typeof x==='string'?x.slice(0,max):'';
 const aliases=x=>legacyId(x);
 const date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}/.test(x)?x.slice(0,10):todayISO();
 const size=x=>Number.isFinite(x)&&x>=.25&&x<=4?x:1;
 const units={'gram':'g','grams':'g','g':'g','ml':'mL','cup':'cup','cups':'cup','tsp':'tsp','tbsp':'tbsp','oz':'oz'};
 function unit(q){
   q=String(q||'').trim();
   const m=q.match(/^(\d+(?:\.\d+)?)\s*(g|grams?|ml|cups?|tsp|tbsp|oz)\b(?:\s*\([^)]*\))?$/i);
   return m?{amt:Number(m[1]),unit:units[m[2].toLowerCase()]}:{amt:0,unit:'asneeded',note:q};
 }
 function custom(r,id,status='ready'){
  if(!safeID(id)||!r||typeof r!=='object')return;
  const ingredients=Array.isArray(r.ingredients)?r.ingredients:[];
  d.custom[id]={id,title:text(r.name,120)||'Untitled recipe',desc:text(r.description,1000),coll:'mine',
   status,accent:/^#[0-9a-f]{6}$/i.test(r.color||'')?r.color:'#B9D9EC',yieldText:text(r.yield,300),
   notes:r.note?[text(r.note)]:[],photo:safeImg(o.photos?.[id]),allergens:[],
   groups:[{name:'Ingredients',items:ingredients.slice(0,150).map((x,k)=>({id:'legacy'+k,name:text(x?.name,500),...unit(x?.quantity)}))}],
   steps:(Array.isArray(r.steps)?r.steps:[]).slice(0,100).filter(Boolean).map(s=>({t:text(s.title,200)||'Step',x:text(s.text)}))};
 }
 for(const r of Array.isArray(o.ownRecipes)?o.ownRecipes:[])custom(r,r?.id);
 function draft(x,id){
   if(!x||!x.name)return;
   custom({...x,ingredients:text(x.ingredientText).split('\n').filter(Boolean).map(l=>{
      const p=l.indexOf('|');return p<0?{name:l,quantity:''}:{name:l.slice(p+1).trim(),quantity:l.slice(0,p).trim()};
   })},id,'draft');
 }
 draft(o.recipeDraft,'legacy-recipe-draft');
 for(const [id,v] of Object.entries(o.recipeEdits||{}))if(safeID(id))draft(v,'edit-'+id.slice(0,84));
 const exists=id=>safeID(id)&&(RECIPES.some(r=>r.id===id)||Object.hasOwn(d.custom,id));
 d.fav=[...new Set((Array.isArray(o.favorites)?o.favorites:[]).map(aliases).filter(exists))];
 for(const [key,x] of Object.entries(o.sizes||{})){const id=aliases(key);if(exists(id))d.scale[id]=size(x)}
 for(const [key,list] of Object.entries(o.checked||{})){
  const id=aliases(key);if(!exists(id)||!Array.isArray(list))continue;
  // The shipped formulations changed order; only preserve exact-name matches.
  const before=legacyRecipeData(key), after=RECIPES.find(r=>r.id===id)||d.custom[id];
  if(before&&after)for(const k of list){
    const row=before.ingredients?.[k];
    const match=ingList(after).find(x=>row&&norm(x.name).trim()===norm(row.name).trim());
    if(match)(d.checks[id]||={})[match.id]=true;
  }
 }
 function journal(b,rid){
  const r=RECIPES.find(x=>x.id===rid)||d.custom[rid];const n=d.batches.length+1;
  d.batches.push({id:'legacy-batch-'+n,n,rid,title:r.title,date:date(b.date),f:size(b.size),status:b.noteOnly?'planned':'completed',
   rating:Math.min(5,Math.max(0,Number(b.rating)||0)),well:text(b.well),changed:text(b.changes),
   next:text(b.next),flavorN:text(b.sweetness),textureN:text(b.texture),photos:[safeImg(b.photo)].filter(Boolean),sub:{}});
 }
 for(const b of Array.isArray(o.batches)?o.batches:[]){const id=aliases(b?.id);if(exists(id))journal({...b,size:o.sizes?.[b.id]},id);}
 for(const key of new Set([...Object.keys(o.notes||{}),...Object.keys(o.ratings||{})])){
   const id=aliases(key);if(exists(id)&&(o.notes?.[key]||o.ratings?.[key]))journal({date:new Date().toISOString(),noteOnly:true,well:o.notes?.[key],rating:o.ratings?.[key],size:o.sizes?.[key]},id);
 }
 let seq=0;
 function shop(name,q,src,f,done){
  if(!name)return;
  const u=unit(q), unitName=u.amt?u.unit:'';
  const label=u.amt?name:[text(q,100),name].filter(Boolean).join(' ');
  const key=shopKey(label,unitName);
  if(done)d.shop.checked[key]=true;
  d.shop.items.push({id:'legacy-shopping-'+(++seq),src,name:label,amt:u.amt*f,unit:unitName,cat:catOf(name),key});
 }
 for(const [k,v] of Object.entries(o.shopping||{})){
   const key=k.replace(/:sauce$/,''), id=aliases(key);if(!exists(id)||!v)continue;
   const r=legacyRecipeData(key)||o.ownRecipes?.find(r=>r.id===key);
   const sauce=k.endsWith(':sauce');const items=sauce?r?.extras?.[0]?.ingredients:r?.ingredients;
   const f=size(v.size);if(!Array.isArray(items))continue;
   items.forEach((row,i)=>shop(text(row?.name,500),text(row?.quantity,100),sauce?null:id,f,v.checked?.includes?.(i)));
   if(!sauce)d.shop.srcs[id]={f,only:false};
 }
 for(const x of Array.isArray(o.custom)?o.custom:[])shop(text(x?.text,180),'',null,1,!!x?.done);
 const t=o.timer;
 if(t?.running&&Number.isFinite(t.end)&&t.end>Date.now()){
   const dur=Math.max(1000,Number(t.duration)||t.end-Date.now());
   d.timers.push({id:'legacy-timer',label:text(t.title||t.label,120)||'Recipe timer',dur,end:t.end,state:'run'});
 }
 if(typeof o.voiceURI==='string')d.prefs.voiceURI=text(o.voiceURI,500);
 return d;
}
function legacyRecipeData(id){
 const recipes=globalThis.CHURNED_LEGACY_RECIPES||[];
 return recipes.find(r=>r.id===id);
}
/* ============ recipe helpers ============ */
const ALL=()=>RECIPES.concat(Object.values(S.custom));
const R=id=>RECIPES.find(r=>r.id===id)||(Object.hasOwn(S.custom,id)?S.custom[id]:undefined);
const isCustom=r=>!!(r&&Object.hasOwn(S.custom,r.id));
const statusOf=r=>r.status||'founding';
const ingList=r=>(r.groups||[]).flatMap(g=>g.items.map(i=>Object.assign({group:g.name},i)));
const FR={0.125:'⅛',0.25:'¼',0.333:'⅓',0.5:'½',0.667:'⅔',0.75:'¾',0.875:'⅞'};
function frac(v){v=+v;if(!isFinite(v))return '';let w=Math.floor(v),r=v-w,best=0,bd=r;
 for(const k of [0,0.125,0.25,0.333,0.5,0.667,0.75,0.875,1]){const d=Math.abs(r-k);if(d<bd-1e-9){bd=d;best=k}}
 if(best===1){w++;best=0}const f=best?FR[best]:'';return (w?w:'')+(f||(!w?'0':''))}
function num(v){v=+v;if(v>=10)return Math.round(v).toLocaleString();const r=Math.round(v*10)/10;return String(r)}
function fmtAmt(a,u){a=+a;
 if(u==='asneeded')return 'as needed'; if(u==='taste')return 'to taste';
 if(u==='g')return num(a)+' g'; if(u==='mL'||u==='ml')return num(a)+' mL';
 if(u==='tsp'&&a>0&&frac(a)==='0')return 'a few drops';
 if(u==='tsp'||u==='tbsp'||u==='pinch')return frac(a)+' '+u+(u==='pinch'&&a>1.2?'es':'');
 if(u==='strip')return frac(a)+' strip'+(a>1.1?'s':'');
 if(u==='ct')return frac(a);
 if(!a&&a!==0)return esc(u);
 return (a<10?frac(a):num(a))+(u?' '+u:'');}
function tC(f){return Math.round((f-32)*5/9)}
function fmtTemp(t,withC=true){if(!t)return '';t=String(t);
 const c=withC&&S.prefs.c;const m=t.match(/(≤)?\s*(-?\d+)(?:\s*[–-]\s*(-?\d+))?/);if(!m)return esc(t);
 const a=+m[2],b=m[3]?+m[3]:null;
 if(m[1])return `${a}°F ${a<=10?'or colder':'or below'}`+(c?` · ${tC(a)<0?'−'+Math.abs(tC(a)):tC(a)}°C`:'');
 return `${a}${b!=null?'–'+b:''}°F`+(c?` · ${tC(a)}${b!=null?'–'+tC(b):''}°C`:'');}
const factor=id=>Number.isFinite(+S.scale[id])?Math.min(4,Math.max(.25,+S.scale[id])):1;
function fill(text,r,f){const ings=ingList(r);
 return esc(text).replace(/\{w:([\d.]+)\}/g,(m,n)=>`<b class="amt">${fmtAmt(n*f,'g')}</b>`)
  .replace(/\{n:([\d.]+)\}/g,(m,n)=>`<b class="amt">${Math.max(1,Math.round(n*f))}</b>`)
  .replace(/\{([^{}]+)\}/g,(m,k)=>{const kk=k.trim().toLowerCase();const i=ings.find(x=>x.id===k)||ings.find(x=>(x.name||'').toLowerCase()===kk);return i?`<b class="amt">${fmtAmt(i.amt*f,i.unit)}</b>`:m});}
const plain=html=>html.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
function yieldTxt(r,f){if(r.yieldText&&isCustom(r))return f===1?r.yieldText:r.yieldText+' × '+frac(f);if(isBru(r))return bruCount(r,f)+' ramekins';
 return f===0.5?'≈ 1 pint':f===1?'≈ 1 quart':f===2?'≈ 2 quarts':'≈ '+frac(f)+' qt'}
const NUTS=['Pistachios','Hazelnuts','Pecans','Walnuts','Peanuts','Almonds'];
function collName(r){return isCustom(r)?(r.collLabel||'My Creations'):COLLECTIONS[r.coll]?.name||''}
function equipFor(r){if(isBru(r))return BRU_EQUIP;const e=[...EQUIP.base];(r.extra||[]).forEach(k=>{if(EQUIP[k]&&!e.includes(EQUIP[k]))e.splice(5,0,EQUIP[k])});return e}
/* Eight to a batch, or however many she says hers makes. */
const bruCount=(r,f)=>Math.max(1,Math.round((isCustom(r)&&parseInt(r.yieldText)||4)*f));
const factorLabel=f=>f===0.5?'Half batch':f===1?'Full batch':f===2?'Double batch':frac(f)+'× batch';
const batchesFor=id=>S.batches.filter(b=>b.rid===id).sort((a,b)=>b.n-a.n);
const yolkCount=g=>{const n=Math.round(g/18);return n<1?'':`about ${n} large`};

/* ============ shopping categories ============ */
function catOf(n){n=n.toLowerCase();
 const T=[['Eggs',/yolk|egg/],['Chocolate',/cocoa butter/],['Specialty ingredients',/mint leaves/],['Dairy',/cream cheese|cream|milk powder|whole milk|butter|milk\b/],['Specialty ingredients',/bourbon|rum|tequila|dextrose|coconut milk|coffee|orgeat|curaçao|bitters|luxardo/],
 ['Mix-ins',/cookie|peanut butter cup|graham/],['Chocolate',/chocolate|cocoa|couverture/],['Nuts and seeds',/pistachio|hazelnut|pecan|walnut|peanut|almond|coconut/],
 ['Fruit',/strawberr|raspberr|blueberr|cherr|peach|lemon|lime|orange|banana/],['Extracts and flavorings',/extract|vanilla|peppermint|lavender|ginger|cinnamon|clove|paste/],['Baking ingredients',/sugar|salt|molasses|honey|maple|syrup|water/]];
 for(const [c,re] of T)if(re.test(n))return c;return 'Other'}
const CATS=['Dairy','Eggs','Fruit','Baking ingredients','Chocolate','Nuts and seeds','Extracts and flavorings','Mix-ins','Specialty ingredients','Other'];
const shopKey=(name,unit)=>name.toLowerCase().replace(/\s*\(.*?\)\s*/g,' ').replace(/,\s*(to start|to taste|chopped|finely chopped|softened|melted|crushed).*$/,'').replace(/\s+/g,' ').trim()+'|'+unit;
function addToShop(rid,f,onlyUnchecked){const r=R(rid);if(!r)return 0;const ch=S.checks[rid]||{};
 S.shop.items=S.shop.items.filter(i=>i.src!==rid);let n=0;
 ingList(r).forEach(i=>{if(i.unit==='asneeded'||i.unit==='taste'||!(+i.amt))return;if(onlyUnchecked&&ch[i.id])return;
  S.shop.items.push({id:uid('s'),src:rid,name:i.name,amt:i.amt*f,unit:i.unit,cat:catOf(i.name),key:shopKey(i.name,i.unit)});n++});
 S.shop.srcs[rid]={f,only:!!onlyUnchecked};save();return n}
function mergedShop(){const m=new Map();S.shop.items.forEach(i=>{const k=i.key;if(!m.has(k))m.set(k,{key:k,name:i.name,unit:i.unit,amt:0,cat:i.cat,srcs:[],custom:i.src==null});const e=m.get(k);e.amt+=(+i.amt||0);if(i.src)e.srcs.push(i.src)});return [...m.values()]}

/* ============ timers ============ */
const now=()=>Date.now();
function tLeft(t){return t.state==='run'?Math.max(0,t.end-now()):t.state==='pause'?t.left:0}
function fmtT(ms){const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}:${pad2(m)}:${pad2(x)}`:`${m}:${pad2(x)}`}
function addTimer(label,min,key){if(!Number.isFinite(min)||min<=0||min>1440){toast('Choose a timer up to 24 hours');return null;}const d=Math.round(min*60000);if(key)S.timers=S.timers.filter(t=>t.key!==key);
 const t={id:uid('t'),label,dur:d,end:now()+d,state:'run'};if(key)t.key=key;S.timers.push(t);save();renderDock();if(!key)toast(`Timer started: ${fmtT(d)}`);return t}
const timerFor=key=>S.timers.find(t=>t.key===key);
function tAct(id,a){const t=S.timers.find(x=>x.id===id);if(!t)return;
 if(a==='pause'&&t.state==='run'){t.left=tLeft(t);t.state='pause'}
 else if(a==='resume'&&t.state==='pause'){t.end=now()+t.left;t.state='run'}
 else if(a==='reset'){t.end=now()+t.dur;t.state='pause';t.left=t.dur}
 else if(a==='plus'){if(t.state==='run')t.end+=300000;else{t.left=(t.left||0)+300000;if(t.state==='done'){t.state='pause'}}}
 else if(a==='minus'){if(t.state==='run')t.end=Math.max(now()+1000,t.end-300000);else if(t.state==='pause')t.left=Math.max(1000,t.left-300000)}
 else if(a==='del'){S.timers=S.timers.filter(x=>x.id!==id)}
 save();renderDock();refreshTimersUI()}
/* Chime is off unless she turns it on beside a timer. */
let audioCtx=null;
function unlockAudio(){try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume&&audioCtx.resume()}catch(e){}}
function chime(){if(!S.prefs.chime||!audioCtx)return;try{[0,.22,.44,1.1,1.32,1.54].forEach((d,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime+d;o.type='sine';o.frequency.value=[784,988,1175][i%3];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+.55)})}catch(e){}}
function tick(){let ch=false;S.timers.forEach(t=>{if(t.state==='run'&&t.end<=now()){t.state='done';ch=true;
  toast(`${t.label}: time’s up`,6000);chime();
  try{if(S.prefs.notif&&'Notification' in window&&Notification.permission==='granted')new Notification('Churned',{body:t.label+': time’s up',tag:t.id})}catch(e){}
  try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}});
 if(ch){save();renderDock();refreshTimersUI()}
 $$('[data-tm]').forEach(el=>{const t=S.timers.find(x=>x.id===el.dataset.tm);if(t){const v=t.state==='done'?'Done':fmtT(tLeft(t));if(el.textContent!==v)el.textContent=v}});
 $$('[data-ring]').forEach(el=>{const t=S.timers.find(x=>x.id===el.dataset.ring);if(t)el.style.setProperty('--left',t.state==='done'?0:tLeft(t)/t.dur)})}
function renderDock(){let d=$('#tdock');if(!d){d=document.createElement('div');d.id='tdock';d.className='tdock noprint';document.body.appendChild(d)}
 const cur=$('.guide')?.dataset.step,home=!!$('.facade');const list=/^#?(gift|board)/.test(location.hash.slice(1))?[]:S.timers.filter(t=>!t.key||(t.key!==cur&&!home));
 d.innerHTML=list.map(t=>`<button class="tpill ${t.state==='done'?'done':''}" data-act="timers" aria-label="Timer: ${esc(t.label)}">${icon('timer',20)}<span class="tm" data-tm="${esc(t.id)}">${t.state==='done'?'Done':fmtT(tLeft(t))}</span><small>${esc(t.label.replace(/^Madagascar /,''))}${t.state==='pause'?' (paused)':''}</small></button>`).join('')}
function timerRows(){if(!S.timers.length)return '<p class="soft">No timers running.</p>';
 return S.timers.map(t=>`<div class="timer ${t.state==='done'?'done':''}"><span class="tm" data-tm="${esc(t.id)}">${t.state==='done'?'Done':fmtT(tLeft(t))}</span><span class="tl">${esc(t.label)}${t.state==='pause'?'<br><span class="soft small">Paused</span>':''}</span>
 <span class="tb">${t.state==='run'?`<button class="ib" data-act="t" data-a="pause" data-id="${esc(t.id)}" aria-label="Pause">${I.pause}</button>`:t.state==='pause'?`<button class="ib" data-act="t" data-a="resume" data-id="${esc(t.id)}" aria-label="Resume">${I.play}</button>`:''}
 <button class="ib" data-act="t" data-a="reset" data-id="${esc(t.id)}" aria-label="Reset">${I.reset}</button><button class="ib" data-act="t" data-a="del" data-id="${esc(t.id)}" aria-label="Remove">${I.close}</button></span>
 <span class="tadj"><button class="btn sm soft" data-act="t" data-a="minus" data-id="${esc(t.id)}">− 5 min</button><button class="btn sm soft" data-act="t" data-a="plus" data-id="${esc(t.id)}">+ 5 min</button></span></div>`).join('')}
function refreshTimersUI(){const b=$('#timerlist');if(b)b.innerHTML=timerRows();if(typeof refreshStepTimer==='function')refreshStepTimer()}

/* ============ UI primitives ============ */
function toast(msg,ms=2600){$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)}
let lastFocus=null;
function sheet(html,opts={}){closeSheet(true);lastFocus=document.activeElement;const s=document.createElement('div');s.className='scrim';s.id='scrim';
 s.innerHTML=`<div class="sheet ${opts.cls||''}" role="dialog" aria-modal="true" aria-label="${esc(opts.label||'Dialog')}" tabindex="-1"><div class="grab" aria-hidden="true"></div>${opts.sticky?'':`<button class="ib sheet-x" data-act="close" aria-label="Close">${I.close}</button>`}${html}</div>`;
 s.addEventListener('click',e=>{if(e.target===s&&!opts.sticky)closeSheet()});document.body.appendChild(s);const app=$('#app');if(app)app.inert=true;const sh=$('.sheet',s);setTimeout(()=>(sh.querySelector('[autofocus]')||sh).focus({preventScroll:true}),30);return sh}
function closeSheet(quiet){const s=$('#scrim');const app=$('#app');if(app)app.inert=false;if(s){s.remove();if(!quiet&&lastFocus&&lastFocus.isConnected)try{lastFocus.focus({preventScroll:true})}catch(e){}}}
function ask({title,body='',ok='OK',cancel='Cancel',danger=false,typed=null}){return new Promise(res=>{
 const sh=sheet(`<h2>${esc(title)}</h2><div class="soft">${body}</div>${typed?`<label class="fld"><span>Type ${esc(typed)} to confirm</span><input class="in" id="typed" autocomplete="off" autocapitalize="characters"></label>`:''}
 <div class="row" style="margin-top:20px"><button class="btn ${danger?'danger':''}" id="okb">${esc(ok)}</button>${cancel?`<button class="btn line" id="cb">${esc(cancel)}</button>`:''}</div>`,{sticky:true,label:title});
 $('#okb',sh).onclick=()=>{if(typed&&($('#typed',sh).value.trim().toUpperCase()!==typed.toUpperCase())){toast('Type '+typed+' to confirm');return}closeSheet();res(true)};
 const c=$('#cb',sh);if(c)c.onclick=()=>{closeSheet();res(false)}})}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('Copied');return true}catch(e){
 const sh=sheet(`<h2>Copy</h2><p class="soft">Press and hold inside the box, then choose Copy.</p><textarea class="in" style="min-height:240px" readonly>${esc(t)}</textarea><button class="btn wide" style="margin-top:12px" data-act="close">Done</button>`,{label:'Copy'});const ta=$('textarea',sh);ta.focus();ta.select();return false}}
async function shareText(title,text){try{if(!EMBED&&navigator.share){await navigator.share({title,text});return}}catch(e){if(e&&e.name==='AbortError')return}copyText(text)}
async function shareCanvas(c,name,title){const url=c.toDataURL('image/png');let shared=false;
 try{const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],name,{type:'image/png'});if(!EMBED&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title});shared=true}}catch(e){if(e&&e.name==='AbortError')shared=true}
 if(!shared)sheet(`<h2>${esc(title)}</h2><p class="soft">Press and hold the picture, then choose <b>Save to Photos</b>.</p><img src="${url}" alt="${esc(title)}" style="width:100%;border-radius:18px;display:block"><button class="btn wide" style="margin-top:16px" data-act="close">Done</button>`,{label:title})}
function stars(v,name,sm){return `<div class="stars ${sm?'sm':''}" role="radiogroup" aria-label="${esc(name)}">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${n===v}" data-on="${n<=v}" data-act="star" data-f="${name}" data-v="${n}" aria-label="${n} star${n>1?'s':''}">${I.starF}</button>`).join('')}</div>`}
const starsRO=v=>v?`<span class="stars-ro" role="img" aria-label="${v} of 5 stars">${'★'.repeat(v)}<span style="opacity:.3">${'★'.repeat(5-v)}</span></span>`:'';
async function readPhoto(file,max=1000){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};img.onerror=rej;img.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
const safeImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';

/* ============ sprinkles ============ */
let sprk=null;
function sprinkle(x,y,n=70,o={}){snd('sprinkle',Math.min(30,8+Math.round(n/6)));if(REDUCED())return;
 let c=$('#sprk');if(!c){c=document.createElement('canvas');c.id='sprk';c.setAttribute('aria-hidden','true');document.body.appendChild(c)}
 const dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;c.width=w*dpr;c.height=h*dpr;const g=c.getContext('2d');if(!g)return;g.scale(dpr,dpr);
 const cols=o.colors||['#FD7EAA','#FFFFFF','#6FC1F2','#562302','#F63A6D','#EBAD67'];
 const ps=(sprk&&sprk.ps)||[];
 for(let i=0;i<n;i++){const a=(o.angle??-Math.PI/2)+(Math.random()-.5)*(o.spread??2.2),v=(o.power??11)*(.45+Math.random()*.75);
  ps.push({x:x+(Math.random()-.5)*(o.width||20),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.300,vr:(Math.random()-.5)*.3,l:12+Math.random()*9,c:cols[i%cols.length],t:0})}
 if(sprk){sprk.ps=ps;return}
 sprk={ps};let last=performance.now();
 const step=t=>{const k=Math.min(2.500,(t-last)/16.700);last=t;g.clearRect(0,0,w,h);sprk.ps=sprk.ps.filter(p=>p.y<h+30&&p.t<260);
  for(const p of sprk.ps){p.t+=k;p.vy+=.28*k;p.vx*=Math.pow(.988,k);p.x+=p.vx*k;p.y+=p.vy*k;p.r+=p.vr*k;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=p.t>200?Math.max(0,(260-p.t)/60):1;g.fillStyle=p.c;g.beginPath();const l=p.l,b=3.400;g.moveTo(-l/2+b,-b);g.arcTo(l/2,-b,l/2,b,b);g.arcTo(l/2,b,-l/2,b,b);g.arcTo(-l/2,b,-l/2,-b,b);g.arcTo(-l/2,-b,l/2,-b,b);g.closePath();g.fill();g.restore()}
  if(sprk.ps.length)requestAnimationFrame(step);else{g.clearRect(0,0,w,h);sprk=null;c.remove()}};
 requestAnimationFrame(step)}
function sprinkleFrom(el,n,o){if(!el)return;const b=el.getBoundingClientRect();sprinkle(b.left+b.width/2,b.top+b.height/2,n,o)}

/* Files from v34 that travel separately: 25 recipe recordings, the cookbook PDF and Jordan's recorded hello.
   Drop them in at their old paths and the app finds them by itself. */
const EXTRAS={voices:false,pdf:false,hello:false};
const XKEY='churned.extras';
async function findExtras(){try{const c=JSON.parse(localStorage.getItem(XKEY)||'null');if(c)Object.assign(EXTRAS,c.x);if(EMBED||!/^https?:$/.test(location.protocol)||(c&&Date.now()-c.at<864e5))return false;
 const has=async(u,t)=>{try{const r=await fetch(u,{method:'HEAD'});return r.ok&&(r.headers.get('Content-Type')||'').includes(t)}catch(e){return null}};
 const v=await has('audio/recipes/vanilla.mp3','audio'),p=await has('assets/CHURNED_Cookbook.pdf','pdf'),h=await has('christmas/audio/christmas-welcome.mp3','audio');if(v===null&&p===null&&h===null)return false;
 const n={voices:!!v,pdf:!!p,hello:!!h},ch=JSON.stringify(n)!==JSON.stringify(EXTRAS);Object.assign(EXTRAS,n);localStorage.setItem(XKEY,JSON.stringify({x:n,at:Date.now()}));return ch}catch(e){return false}}
