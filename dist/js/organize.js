/* Arranging the place: what is in the ice cream case, her own shelves, and the order things come in.
   Shawn does it on the Arrange page; Bella does it with the same functions. Nothing here can delete a recipe, and every change can be undone. */
const CASE_MAX=16,SHELF_MAX=24,HOME_PARTS=[['case','The ice cream case'],['brulee','Ice Cream Brûlée'],['shelves','My shelves'],['business','Run the place'],['lab','Invent a flavor']];
const okId=x=>typeof x==='string'&&/^[\w-]{1,90}$/.test(x),ids=(l,n)=>Array.isArray(l)?[...new Set(l.filter(okId))].slice(0,n):null;
const fullOrder=(l,all)=>[...(l||[]).filter(x=>all.includes(x)),...all.filter(x=>!(l||[]).includes(x))];
function cleanOrg(o){o=obj(o);const seen=new Set();return {case:ids(o.case,CASE_MAX),book:ids(o.book,500),home:ids(o.home,9),colls:ids(o.colls,20),shelves:(Array.isArray(o.shelves)?o.shelves:[]).filter(s=>s&&okId(s.id)&&!seen.has(s.id)&&seen.add(s.id)).slice(0,20).map(s=>({id:s.id,name:String(s.name||'My shelf').slice(0,40),ids:ids(s.ids,SHELF_MAX)||[]}))}}
const org=()=>S.org||(S.org=cleanOrg());
const canShow=r=>r&&!isIdea(r)&&!isDraft(r);
const homeOrder=()=>fullOrder(org().home,HOME_PARTS.map(x=>x[0])),collOrder=()=>fullOrder(org().colls,COLL_ORDER);
function bookOrder(l){const b=org().book;if(!b)return l;const at=new Map(b.map((x,i)=>[x,i]));return l.slice().sort((x,y)=>(at.get(x.id)??-1)-(at.get(y.id)??-1))}
const shelfRecipes=s=>s.ids.map(R).filter(Boolean);

/* Every place that holds things in an order. */
function places(){const o=org();return [
 {k:'case',name:'the ice cream case',max:CASE_MAX,get:()=>caseList().map(r=>r.id),set:l=>{o.case=l},show:()=>go('home')},
 {k:'favorites',name:'her favorites',max:200,get:()=>S.fav.filter(R),set:l=>{S.fav=l},show:()=>go('favorites')},
 {k:'cookbook',name:'the cookbook',fixed:1,get:()=>bookList().map(r=>r.id),set:l=>{o.book=l},show:()=>{Q='';FC='all';go('flavors')}},
 {k:'home',name:'the home page',fixed:1,parts:HOME_PARTS,get:homeOrder,set:l=>{o.home=l},show:()=>go('home')},
 {k:'collections',name:'the collections',fixed:1,parts:COLL_ORDER.map(c=>[c,COLLECTIONS[c].name]),get:collOrder,set:l=>{o.colls=l},show:()=>go('home')},
 {k:'shelves',name:'the shelves',fixed:1,parts:o.shelves.map(s=>[s.id,s.name]),get:()=>o.shelves.map(s=>s.id),set:l=>{o.shelves=l.map(i=>o.shelves.find(s=>s.id===i)).filter(Boolean)},show:()=>go('arrange')},
 ...o.shelves.map(s=>({k:'shelf',id:s.id,name:'the '+s.name+' shelf',label:s.name,max:SHELF_MAX,get:()=>s.ids.filter(R),set:l=>{const x=org().shelves.find(y=>y.id===s.id);if(x)x.ids=l},show:()=>{Q='';FC='shelf-'+s.id;go('flavors')}})),
 ...S.menus.map(m=>({k:'menu',id:m.id,name:'the menu '+m.name,label:m.name,max:24,get:()=>(m.flavors||[]).filter(R),set:l=>{const x=S.menus.find(y=>y.id===m.id);if(x)x.flavors=l},show:()=>go('menu-'+m.id)}))]}
const bookList=()=>bookOrder(ALL().slice().sort((a,b)=>(isCustom(a)?-1:0)-(isCustom(b)?-1:0)));

/* Undo. It remembers the last twenty arrangements for as long as the app is open. */
const PAST=[];
const arrangement=()=>JSON.stringify({org:org(),fav:S.fav,menus:S.menus.map(m=>[m.id,m.flavors])});
function arrange(fn){const was=arrangement();fn();if(arrangement()===was)return false;PAST.push(was);if(PAST.length>20)PAST.shift();save();return true}
function unarrange(){const t=PAST.pop();if(!t)return false;const o=JSON.parse(t);S.org=cleanOrg(o.org);S.fav=o.fav;for(const [i,f] of o.menus){const m=S.menus.find(x=>x.id===i);if(m)m.flavors=f}save();return true}
function newShelf(name){name=String(name||'').replace(/\s+/g,' ').trim().slice(0,40);if(!name||org().shelves.length>=20)return null;const s={id:uid('sh'),name,ids:[]};arrange(()=>org().shelves.push(s));return org().shelves.find(x=>x.id===s.id)}
function moveIn(l,i,to){l=l.slice();const [x]=l.splice(i,1);l.splice(Math.max(0,Math.min(l.length,to)),0,x);return l}

/* ---------- the page where Shawn does it by hand ---------- */
function shelvesHome(){const l=org().shelves.filter(s=>shelfRecipes(s).length);return l.map(s=>`<section class="sec"><div class="sec-h"><h2 class="t2">${esc(s.name)}</h2><a class="link" href="#flavors" data-act="shelf" data-id="${esc(s.id)}">See the shelf</a></div>${tiles(shelfRecipes(s).slice(0,4))}</section>`).join('')}
const line=(p,key,name,i,n,rm)=>`<li><b>${esc(name)}</b><button class="ib" data-act="orgmove" data-p="${esc(p)}" data-i="${i}" data-d="-1" aria-label="Move ${esc(name)} up" ${i?'':'disabled'}>${I.up}</button><button class="ib" data-act="orgmove" data-p="${esc(p)}" data-i="${i}" data-d="1" aria-label="Move ${esc(name)} down" ${i<n-1?'':'disabled'}>${I.down}</button>${rm?`<button class="ib" data-act="orgout" data-p="${esc(p)}" data-i="${i}" aria-label="Take ${esc(name)} out">${I.close}</button>`:''}</li>`;
const placeKey=p=>p.id?p.k+':'+p.id:p.k,placeBy=k=>places().find(p=>placeKey(p)===k);
function flavorLines(p){const k=placeKey(p),l=p.get();return `${l.length?`<ol class="org">${l.map((x,i)=>line(k,x,R(x).title,i,l.length,true)).join('')}</ol>`:'<p class="soft">Nothing on it yet.</p>'}${l.length<p.max?`<label class="fld"><span>Add a flavor to ${esc(p.label||'the case')}</span><select class="in" data-orgadd="${esc(k)}"><option value="">Choose a flavor</option>${ALL().filter(r=>canShow(r)&&!l.includes(r.id)).map(r=>`<option value="${esc(r.id)}">${esc(r.title)}</option>`).join('')}</select></label>`:''}`}
V.arrange=()=>{const P=k=>places().find(p=>p.k===k),parts=p=>{const l=p.get();return `<ol class="org">${l.map((x,i)=>line(p.k,x,p.parts.find(y=>y[0]===x)[1],i,l.length)).join('')}</ol>`};
 return {top:topbar({back:1,title:'Arrange'}),html:`<div class="read"><h1 class="t1" style="margin:8px 0 12px">Arrange my creamery</h1><p class="lead soft">Move things around until it feels like yours. Your recipes are never deleted from here.</p>${PAST.length?`<button class="btn line sm" data-act="orgundo">${I.undo} Undo the last move</button>`:''}
 <h2 class="sec2">The ice cream case</h2>${flavorLines(P('case'))}${org().case?'<button class="btn line sm" data-act="orgauto">Let the case fill itself</button>':'<p class="soft">Right now it fills itself with your favorites and the flavors you looked at last.</p>'}
 <h2 class="sec2">My shelves</h2><p class="soft">Group flavors your way, like Summer or Jordan’s favorites. Each shelf shows on your home page and with the flavors.</p>${places().filter(p=>p.k==='shelf').map(p=>`<details class="acc" ${ORG_OPEN===p.id?'open':''}><summary>${esc(p.label)}</summary><div class="b">${flavorLines(p)}<label class="fld"><span>Name of the shelf</span><input class="in" data-orgname="${esc(p.id)}" value="${esc(p.label)}" maxlength="40"></label><button class="btn line sm" data-act="orgshelfoff" data-id="${esc(p.id)}">Take this shelf down</button></div></details>`).join('')}<form class="row" style="flex-wrap:nowrap;margin-top:16px" data-form="newshelf"><input class="in" id="shelfname" placeholder="Name a new shelf" aria-label="Name a new shelf" maxlength="40"><button class="btn">Add</button></form>
 <h2 class="sec2">The home page</h2>${parts(P('home'))}<h2 class="sec2">The collections</h2>${parts(P('collections'))}</div>`}};
let ORG_OPEN=null;
document.addEventListener('click',e=>{const el=e.target.closest?.('[data-act]');if(!el)return;const a=el.dataset.act,p=el.dataset.p&&placeBy(el.dataset.p),i=+el.dataset.i;if(p?.k==='shelf')ORG_OPEN=p.id;
 if(a==='orgmove'&&p){const d=+el.dataset.d,name=el.getAttribute('aria-label');arrange(()=>p.set(moveIn(p.get(),i,i+d)));render(true);const b=$$('.org button').find(x=>x.dataset.p===el.dataset.p&&+x.dataset.i===i+d&&x.dataset.d===el.dataset.d&&!x.disabled);b?.focus({preventScroll:true})}
 else if(a==='orgout'&&p){const l=p.get();if(p.k==='case'&&l.length<2){toast('Keep at least one flavor in the case');return}arrange(()=>p.set(l.filter((_,k)=>k!==i)));render(true)}
 else if(a==='orgundo'){if(unarrange()){toast('Put back the way it was');render(true)}}
 else if(a==='orgauto'){arrange(()=>{org().case=null});render(true)}
 else if(a==='orgshelfoff'){arrange(()=>{org().shelves=org().shelves.filter(s=>s.id!==el.dataset.id)});if(FC==='shelf-'+el.dataset.id)FC='all';toast('Shelf taken down. The recipes are still here.');render(true)}
 else if(a==='shelf'){Q='';FC='shelf-'+el.dataset.id}});
document.addEventListener('change',e=>{const d=e.target.dataset||{};if(d.orgadd&&e.target.value){const p=placeBy(d.orgadd),v=e.target.value;if(p?.k==='shelf')ORG_OPEN=p.id;if(p&&R(v)){arrange(()=>p.set([...p.get(),v].slice(0,p.max)));render(true)}}
 else if(d.orgname){const s=org().shelves.find(x=>x.id===d.orgname),t=e.target.value.replace(/\s+/g,' ').trim();if(s&&t){ORG_OPEN=s.id;arrange(()=>{s.name=t.slice(0,40)});render(true)}}});
document.addEventListener('submit',e=>{if(e.target.dataset?.form!=='newshelf')return;e.preventDefault();const s=newShelf($('#shelfname').value);if(!s){toast(org().shelves.length>=20?'That’s plenty of shelves':'Give the shelf a name first');return}ORG_OPEN=s.id;toast('Shelf added');render(true)});
