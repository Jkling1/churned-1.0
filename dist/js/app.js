/* Router, events, launch. */
const route=()=>location.hash.replace(/^#/,'');
let lastHash=null,skipHash=null;const trail=[],pos={};
function go(h){if(route()!==h){skipHash=h;location.hash=h}closeSheet(true);render()}
function back(){if(trail.length>1&&trail[trail.length-2]!==trail[trail.length-1])history.back();else go('home')}
addEventListener('hashchange',()=>{if(skipHash!==null&&route()===skipHash){skipHash=null;return}skipHash=null;closeSheet(true);render()});

function viewFor(h){
 if(h==='gift'&&!splashSeen)return splashView();
 const gp=giftPage(h);if(gp)return giftView(gp);
 const m=/^(r|cook|quick|lab|batch|newbatch|editbatch|menu|board|plan|costs)-(.+)$/.exec(h);
 if(m){const [,k,id]=m;return k==='r'?V.recipe(id):k==='cook'?guideView(id,false):k==='quick'?(id==='vanilla'?guideView(id,true):V.missing()):k==='menu'?menuView(id):k==='board'?boardView(id):k==='plan'?planView(id):V[k](id)}
 return Object.hasOwn(V,h)&&h!=='recipe'&&h!=='missing'?V[h]():V.missing()}
/* v34's entry points, kept for old links and the test suite */
V.quick=id=>id==='vanilla'?guideView(id,true):V.missing();V.cook=(id,q)=>guideView(id,!!q);

/* Whichever part of a guided step scrolls: the whole page upright, the steps alone when they sit beside the picture. */
const stepScroller=()=>{const b=$('#cookbody'),s=b&&$('.g-sheet',b);return s&&getComputedStyle(s).overflowY==='auto'?s:b};
function render(keep){stopNarration();const app=$('#app');let h=route()||'home';if(h!=='game'&&$('#ge')){$('#ge').remove();app.inert=false}const old='#'+h,to=oldHash(old);if(to!==old){history.replaceState(null,'',to);h=to.slice(1)}
 if(lastHash!==null&&lastHash!==h)pos[lastHash]=scrollY;
 const returning=trail.length>1&&trail[trail.length-2]===h;if(returning)trail.pop();else if(trail[trail.length-1]!==h){trail.push(h);if(trail.length>60)trail.shift()}
 let v;try{v=viewFor(h)}catch(e){console.error(e);v={top:topbar({back:1}),html:`<div class="read empty">${coneSVG(null)}<h1 class="t2">Something went wrong</h1><p>Your notes are safe. Try going back.</p><a class="btn" href="#home">Back to Churned</a></div>`}}
 document.body.className=[v.cls||'',v.full?'full':'',B.s!=='off'?'talking':''].filter(Boolean).join(' ');const bg=v.bg||(v.cls==='reserve'?'#2E1304':'#FDF2DE');document.documentElement.style.backgroundColor=bg;document.body.style.backgroundColor=v.full?bg:'';$('meta[name="theme-color"]')?.setAttribute('content',bg);
 const y=scrollY,xs=keep?$$('.chips,.pans,.scrollx').map(e=>e.scrollLeft):null,body=keep&&stepScroller()?.scrollTop;
 app.innerHTML=(v.top||'')+'<main id="main">'+v.html+'</main>'+(v.full?'':nav(v.nav));
 if(xs)$$('.chips,.pans,.scrollx').forEach((e,i)=>{if(xs[i])e.scrollLeft=xs[i]});if(body)stepScroller().scrollTop=body;
 if(keep)scrollTo(0,y);else if(lastHash!==h)scrollTo(0,returning?pos[h]||0:0);
 if(wake&&!v.cook&&!/^board-/.test(h))keepAwake(false);
 const changed=lastHash!==h;lastHash=h;renderDock();v.after&&v.after();$$('textarea.in').forEach(t=>{if(t.value&&t.id!=='restoretxt')grow(t)});
 if(changed&&!v.full&&h!=='search'){const t=$('#main h1');if(t&&!t.classList.contains('sr')){t.tabIndex=-1;t.focus({preventScroll:true})}}
 bellaSaw();document.title=h.startsWith('gift')?'A Christmas gift for Mom':'Churned.'}

/* What an ordinary launch shows: the gift until it's been opened, then a batch she was in the middle of, then home. */
function launch(){const h=route();if(h&&h!=='home')return;let to='home';if(!S.gift.opened)to='gift';else{const ss=S.session;if(!h&&ss&&R(ss.rid)&&hasProgress(ss)&&Date.now()-(ss.at||0)<2*36e5&&!guideStep(R(ss.rid),Math.min(ss.i,cookSteps(R(ss.rid)).length-1)).rest)to=(ss.rid==='vanilla'&&!S.gift.done?'quick-':'cook-')+ss.rid}
 if(to==='gift'&&(S.gift.page||0)>1)splashSeen=true;history.replaceState(null,'','#'+to)}

/* ---------- clicks ---------- */
let swallow=0;
document.addEventListener('click',e=>{if(Date.now()<swallow){e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[data-from]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!document.startViewTransition||REDUCED())return;e.preventDefault();const sc=$('.scoop',a),h=a.getAttribute('href').slice(1);if(sc)sc.style.viewTransitionName='hero-scoop';try{const t=document.startViewTransition(()=>{if(sc)sc.style.viewTransitionName='';go(h)});t.ready.catch(()=>{});t.finished.catch(()=>{})}catch(x){go(h)}});
document.addEventListener('click',async e=>{const el=e.target.closest?.('[data-act]');if(!el)return;const a=el.dataset.act,id=el.dataset.id,rid=(/^#(?:r|cook|quick)-(.+)$/.exec(location.hash)||[])[1];
 if(el.tagName==='BUTTON')e.preventDefault();
 switch(a){
 case 'back':back();break;
 case 'close':closeSheet();break;
 case 'menu':menuSheet();break;
 case 'timers':timersSheet();break;
 /* gift */
 case 'gift':goGift(+el.dataset.n,el);break;
 case 'flip':flipSign(el);break;
 case 'official':makeOfficial(el);break;
 case 'unsign':unsign();break;
 case 'quality':addQuality(el);break;
 case 'hello':hello(el);break;
 case 'letter':sheet(`<div class="letter" style="font-size:18px;line-height:1.55;font-weight:600">${LETTER}</div><button class="btn wide" data-act="close">Close the letter</button>`,{label:'A letter from Jordan'});break;
 case 'begin':S.gift.opened=true;S.onb=true;flag(OPENED,true);save();flush();flood(el,'#FF9DBF',()=>{startSession('vanilla');go((S.gift.done?'cook-':'quick-')+'vanilla')});break;
 case 'replay':splashSeen=false;S.gift.page=1;mountGift.cheered=false;save();go('gift');break;
 case 'rewrap':if(await ask({title:'Rewrap the gift?',body:'This erases every recipe, note, batch and menu on this device, and wraps Churned back up.',ok:'Rewrap',danger:true,typed:'REWRAP'})){S=DEF();flag(OPENED,false);flag(FINISHED,false);splashSeen=false;awned=false;mountGift.cheered=false;LAB=BF=null;trail.length=0;flush();go('gift')}break;
 /* guide */
 case 'cook':e.preventDefault();startSession(id);go((el.dataset.quick?'quick-':'cook-')+id);focusQuickStep();break;
 case 'do':doAct(+el.dataset.k);if(S.prefs.awake!==false&&!wake)keepAwake(!guideStep(R(S.session.rid),S.session.i).rest);break;
 case 'quick-complete':moveQuick('complete');break;
 case 'next':moveQuick('next');break;
 case 'quick-back':moveQuick('back');break;
 case 'exitcook':closeSheet(true);keepAwake(false);go('home');toast('Your place is saved.');break;
 case 'guidemenu':guideMenu();break;
 case 'restart':{const r=R(rid);if(await ask({title:'Start this batch over?',body:'This clears your ticks and timers for this batch. The recipe stays the same.',ok:'Start over',danger:true})){dropTimers(rid);delete S.checks[rid];S.session=null;delete S.parked[rid];save();render()}break}
 case 'readstep':readStep(el);break;
 case 'bella':bellaTap();break;
 case 'bellago':bellaStart(el.dataset.say);break;
 case 'bellaend':bellaEnd();break;
 case 'bellamute':bellaMute();break;
 case 'readmethod':readMethod(el);break;
 case 'tex':{const ss=S.session,k=+el.dataset.k,g=guideStep(R(ss.rid),ss.i),[,say,,does]=texOf(g).list[k];(ss.tex=ss.tex||{})[ss.i]=k;save();$$('.tx button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('#tex-m').textContent=say;const n=does==='last'?g.v?.soft??g.acts.length-1:does;snd(n>=0?'right':'tap');if(n>=0&&g.v&&!doneActs(ss,ss.i).includes(n))doAct(n);break}
 case 'tmr':{const ss=S.session,g=guideStep(R(ss.rid),ss.i),key=ss.rid+'/'+ss.i,t=timerFor(key),k=el.dataset.a;unlockAudio();if(k==='start')addTimer(R(ss.rid).title+', '+g.timerLabel.toLowerCase(),g.timer,key);else if(t){if(k==='more')tAct(t.id,'plus'),tAct(t.id,'resume');else tAct(t.id,k==='clear'?'del':k)}refreshStepTimer();tick();break}
 case 'cherry':topIt();break;
 /* brûlée */
 case 'crack':crackIt();break;
 case 'crackall':crackAll();break;
 case 'brulab':newLab({collLabel:'My Brûlées',allergens:['Milk','Eggs']});applyTpl('brulee');go('lab');break;
 case 'quick-home':e.preventDefault();awningTo('home');break;
 case 'finishcook':batchMade(rid);save();break;
 case 'endcook':batchMade(rid);S.toNote=rid;S.session=null;save();go('home');break;
 /* timers */
 case 't':tAct(id,el.dataset.a);break;
 case 'quicktimer':unlockAudio();addTimer(+el.dataset.m>=60?el.dataset.m/60+'-hour timer':el.dataset.m+'-minute timer',+el.dataset.m);refreshTimersUI();break;
 /* cookbook */
 case 'fav':{e.preventDefault();e.stopPropagation();const i=S.fav.indexOf(id),on=i<0;on?S.fav.push(id):S.fav.splice(i,1);save();el.setAttribute('aria-pressed',on);el.innerHTML=on?I.heartF:I.heart;el.classList.remove('pop');void el.offsetWidth;if(on)el.classList.add('pop');el.setAttribute('aria-label',(on?'Remove from':'Add to')+' favorites');if(!on&&/^#(mine|favorites)$/.test(location.hash))render(true);break}
 case 'tipoff':S.prefs.tip=true;save();render(true);break;
 case 'filter':FC=el.dataset.k;Q='';$('#q').value='';$('#qx').hidden=true;$$('#fchips .chip').forEach(b=>b.setAttribute('aria-pressed',b===el));$('#sres').innerHTML=flavorResults();break;
 case 'clearq':Q='';$('#q').value='';$('#qx').hidden=true;$$('#fchips .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===FC));$('#sres').innerHTML=flavorResults();$('#q').focus();break;
 case 'scale':S.scale[rid]=+el.dataset.v;save();render(true);break;
 case 'scalec':sheet(`<h2>Another batch size</h2><p class="soft">Anything from ¼ to 4 times. Every quantity updates, including the ones in the method.</p><form data-form="scalec"><label class="fld"><span>Multiply by</span><input class="in" id="scale-f" name="f" inputmode="decimal" value="${factor(rid)}" autofocus></label><button class="btn wide">Use this size</button></form>`,{label:'Batch size'});break;
 case 'chkreset':delete S.checks[rid];save();render(true);break;
 case 'shopadd':{const n=addToShop(rid,factor(rid),!!el.dataset.only);toast(n?`${n} item${n>1?'s':''} on your shopping list`:'Everything’s already checked off');render(true);break}
 case 'shopvan':addToShop('vanilla',factor('vanilla'),false);render(true);break;
 case 'mine':makeMine(id);break;
 case 'develop':develop(id);break;
 case 'delrec':if(await ask({title:'Delete this recipe?',body:'Your batch records for it stay in the journal.',ok:'Delete',danger:true})){delete S.custom[id];S.fav=S.fav.filter(x=>x!==id);S.menus.forEach(m=>{m.flavors=m.flavors.filter(x=>x!==id)});save();go('mine')}break;
 case 'sharer':{const r=R(rid);shareText(r.title,recipeText(r,factor(rid)));break}
 case 'print':try{window.print()}catch(err){toast('Printing isn’t available here')}break;
 case 'certimg':shareCanvas(await certCanvas(),'Churned-Founding-Certificate.png','Your certificate');break;
 case 'star':{const f=el.dataset.f,v=+el.dataset.v,sub=f.startsWith('sub.')?f.slice(4):null,cur=sub?(BF.sub[sub]=BF.sub[sub]===v?0:v):(BF.rating=BF.rating===v?0:v);$$('button',el.parentElement).forEach(b=>{const n=+b.dataset.v;b.dataset.on=n<=cur;b.setAttribute('aria-checked',n===cur)});break}
 case 'savebatch':saveBatch();break;
 case 'delbatch':if(await ask({title:'Delete this batch?',body:'Its notes, scores and photos will be removed.',ok:'Delete',danger:true})){S.batches=S.batches.filter(b=>b.id!==BF.id);if(S.founding&&S.founding.id===BF.id)S.founding=null;BF=null;save();go('journal')}break;
 case 'bphotodel':BF.photos.splice(+el.dataset.k,1);render(true);break;
 /* laboratory */
 case 'newlab':LAB=null;break;
 case 'labstep':LAB.step=Math.min(6,Math.max(1,LAB.step+ +el.dataset.d));render();scrollTo(0,0);break;
 case 'tpl':{const has=LAB.d.rows.some(r=>!r._concept)||LAB.d.steps.length;if(has&&!(await ask({title:'Replace ingredients and method?',body:'Picking a base replaces the ingredients and steps you have so far.',ok:'Replace'})))return;applyTpl(el.dataset.k);render(true);toast(el.dataset.k==='blank'?'Blank slate':'Base added. Adjust anything.');break}
 case 'dup':{const v=$('#dupsel').value;if(!v){toast('Choose a recipe first');return}const r=R(v);if((LAB.d.rows.length||LAB.d.steps.length)&&!(await ask({title:'Replace ingredients and method?',body:`Copies ${esc(r.title)} into your recipe. The original stays the same.`,ok:'Copy it'})))return;const rows=toRows(r);LAB.d.rows=rows;LAB.d.steps=(r.steps||[]).map(s=>stepRow(s,rows));LAB.d.base=isBru(r)?r.base:'Based on '+r.title;if(isBru(r)&&LAB.d.yieldText==='≈ 1 quart')LAB.d.yieldText='4 ramekins';LAB.d.source=r.id;if(!LAB.d.allergens.length)LAB.d.allergens=r.allergens||[];LAB.d.alcohol=LAB.d.alcohol||!!r.alcohol;render(true);toast('Copied');break}
 case 'radd':LAB.d.rows.push({id:uid('i'),name:'',amt:'',unit:'g',group:'Flavoring',opt:false,note:''});render(true);setTimeout(()=>{const x=$$('[data-k="name"]');x[x.length-1]?.focus()},50);break;
 case 'rdel':LAB.d.rows.splice(+el.dataset.k,1);render(true);break;
 case 'rmv':{const k=+el.dataset.k,d=+el.dataset.d,r=LAB.d.rows;if(r[k+d]){[r[k],r[k+d]]=[r[k+d],r[k]];render(true)}break}
 case 'sadd':LAB.d.steps.push({t:'',x:'',temp:'',timer:'',warn:''});render(true);break;
 case 'tailtpl':LAB.d.steps=LAB.d.steps.concat(tail().map(s=>({t:s.t,x:s.x,temp:s.temp||'',timer:s.timer||'',warn:''})));render(true);break;
 case 'sdel':LAB.d.steps.splice(+el.dataset.k,1);render(true);break;
 case 'smv':{const k=+el.dataset.k,d=+el.dataset.d,r=LAB.d.steps;if(r[k+d]){[r[k],r[k+d]]=[r[k+d],r[k]];render(true)}break}
 case 'tok':{const k=+el.dataset.k,ta=$('#stx'+k),tok='{'+el.dataset.l+'}',s=ta.selectionStart??ta.value.length;ta.value=ta.value.slice(0,s)+tok+' '+ta.value.slice(ta.selectionEnd??s);LAB.d.steps[k].x=ta.value;ta.focus();break}
 case 'color':LAB.d.accent=el.dataset.c;LAB.d.recolor=true;$$('.colors button').forEach(b=>b.setAttribute('aria-pressed',b===el));$('#labscoop').innerHTML=coneSVG({id:LAB.id||'new',accent:el.dataset.c,base:LAB.d.base,recolor:true});break;
 case 'labphotodel':LAB.d.photo='';render(true);break;
 case 'labsave':if(el.dataset.s==='draft'&&!LAB.d.title.trim()){toast('Give it a name to save a draft');return}labSave(el.dataset.s);break;
 /* shopping */
 case 'shoprm':S.shop.items=S.shop.items.filter(i=>i.src!==id);delete S.shop.srcs[id];save();render(true);break;
 case 'shopdel':{const k=el.dataset.k;S.shop.items=S.shop.items.filter(i=>i.key!==k);delete S.shop.checked[k];save();render(true);break}
 case 'shopclear':{const ks=Object.keys(S.shop.checked).filter(k=>S.shop.checked[k]);S.shop.items=S.shop.items.filter(i=>!ks.includes(i.key));ks.forEach(k=>delete S.shop.checked[k]);save();render(true);break}
 case 'shopall':if(await ask({title:'Clear the whole list?',ok:'Clear',danger:true})){S.shop=DEF().shop;save();render(true)}break;
 case 'shopshare':shareText('Churned shopping list',shopText());break;
 /* business */
 case 'newmenu':{const m=makeMenu(el.dataset.k);if(el.dataset.from==='plan')setPlan({menu:m.id});go('menu-'+m.id);break}
 case 'mtheme':{const m=curMenu();m.theme=el.dataset.k;$$('.themes button').forEach(b=>b.setAttribute('aria-pressed',b===el));repaintMenu();break}
 case 'mflav':{const m=curMenu(),i=m.flavors.indexOf(id);i<0?m.flavors.push(id):m.flavors.splice(i,1);el.setAttribute('aria-pressed',i<0);repaintMenu();break}
 case 'addtreat':{const m=curMenu();m.treats.push({n:'',p:0});$('#mtreats').innerHTML=treatRows(m);$$('[data-treat][data-k="n"]').pop()?.focus();break}
 case 'deltreat':{const m=curMenu();m.treats.splice(+el.dataset.i,1);$('#mtreats').innerHTML=treatRows(m);repaintMenu();break}
 case 'delmenu':if(await ask({title:'Delete this menu?',ok:'Delete',danger:true})){S.menus=S.menus.filter(m=>m.id!==id);save();go('menus')}break;
 case 'menuimg':{const m=S.menus.find(x=>x.id===id);toast('Making your picture');shareCanvas(await menuCanvas(m),m.name.replace(/[^\w ]+/g,'').trim()+'.png',m.name);break}
 case 'planmenu':setPlan({menu:planOf().menu===id?'':id});render(true);break;
 case 'pitch':setPlan({pitch:el.dataset.v});$('#plan-pitch').value=el.dataset.v;break;
 case 'shoptype':setPlan({shop:planOf().shop===el.dataset.k?'':el.dataset.k});$$('.shops button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.plan.shop));break;
 case 'guest':{const g=planOf().guests.slice(),v=el.dataset.v,i=g.indexOf(v);i<0?g.push(v):g.splice(i,1);setPlan({guests:g});el.setAttribute('aria-pressed',i<0);break}
 case 'shareplan':shareText('The Churned business plan',planText());break;
 case 'costr':CR=id;if(/^costs-/.test(route()))history.replaceState(null,'','#costs'),lastHash='costs',trail[trail.length-1]='costs';render(true);if(el.closest('.rank'))scrollTo({top:0,behavior:REDUCED()?'auto':'smooth'});break;
 case 'setprice':priceSheet(el.dataset.k);break;
 case 'resetprices':S.prices={};save();render(true);break;
 /* settings and backup */
 case 'notif':try{const p=await Notification.requestPermission();S.prefs.notif=p==='granted';save();toast(p==='granted'?'Timer alerts are on':'Alerts weren’t allowed. Timers still show on screen.')}catch(err){toast('Alerts aren’t available here')}render(true);break;
 case 'exportdl':{const t=JSON.stringify(backupObj()),nm='churned-backup-'+todayISO()+'.json',save=()=>{try{const u=URL.createObjectURL(new Blob([t],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=nm;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Backup saved')}catch(err){copyText(t)}};
  /* From the Home Screen app, the share sheet (Save to Files, Mail) is the reliable way to get a file out. */
  let f=null;try{f=new File([t],nm,{type:'application/json'})}catch(x){}if(STANDALONE&&f&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});toast('Backup shared')}catch(x){if(x?.name!=='AbortError')save()}}else save();break}
 case 'exportcopy':copyText(JSON.stringify(backupObj()));break;
 case 'restorecheck':checkBackup($('#restoretxt').value);break;
 case 'restore':doRestore(el.dataset.m);break;
 case 'teamdel':{const t=planOf().team.slice();t.splice(+el.dataset.i,1);setPlan({team:t});render(true);break}
 default:if(a.startsWith('g:'))gameAct(a.slice(2),el);
 }});

/* ---------- typing, sliding, ticking ---------- */
document.addEventListener('change',async e=>{const t=e.target,rid=(/^#(?:r|cook|quick)-(.+)$/.exec(location.hash)||[])[1];
 if(t.dataset.chk&&rid){S.checks[rid]=S.checks[rid]||{};if(t.checked)S.checks[rid][t.dataset.chk]=true;else delete S.checks[rid][t.dataset.chk];save();
  if($('.guide')){paintPrep();const g=gotOf(R(rid)),ss=S.session;snd(!t.checked?'uncheck':g.got===g.all?'ready':'check',g.got-1);if(g.got===g.all)ss.quickDone={...ss.quickDone,[ss.i]:true};else if(quickComplete(ss,ss.i)){const q={...ss.quickDone};delete q[ss.i];ss.quickDone=q}ss.at=Date.now();save();paintStep()}
  else{const r=R(rid),tot=ingList(r).length,got=ingList(r).filter(i=>S.checks[rid][i.id]).length;snd(!t.checked?'uncheck':got===tot?'ready':'check',got-1);const pg=$('#pg'),pt=$('#pgt');if(pg)pg.style.width=(got/tot*100)+'%';if(pt)pt.textContent=`${got} of ${tot} ready`}}
 else if(t.id==='th-r'){onThermo(t,true);const ss=S.session,g=guideStep(R(ss.rid),ss.i);if($('#thermo').dataset.s==='ok'&&g.v){const k=g.v.at??g.acts.length-1;if(!doneActs(ss,ss.i).includes(k))doAct(k)}}
 else if(t.dataset.shopchk){S.shop.checked[t.dataset.shopchk]=t.checked;save()}
 else if(t.dataset.shopf){const id=t.dataset.shopf;addToShop(id,+t.value,S.shop.srcs[id]?.only);render(true)}
 else if(t.dataset.eq!=null){S.prefs['eq'+t.dataset.eq]=t.checked;save()}
 else if(t.dataset.dress!=null){setPlan({dressed:t.checked});render(true)}
 else if(t.dataset.pref){S.prefs[t.dataset.pref]=t.checked;if(t.dataset.pref==='sound'&&t.checked)snd('ready');if(t.dataset.pref==='chime'&&t.checked){unlockAudio();chime()}if(t.dataset.pref==='awake'&&$('.guide'))keepAwake(t.checked);save()}
 else if(t.dataset.open){const d={...planOf().done};if(t.checked)d[t.dataset.open]=true;else delete d[t.dataset.open];setPlan({done:d})}
 else if(t.dataset.bf!=null){BF[t.dataset.bf]=t.type==='checkbox'?t.checked:t.value}
 else if(t.dataset.lab){const k=t.dataset.lab;LAB.d[k]=k==='alcohol'?t.checked:t.value}
 else if(t.dataset.row!=null){LAB.d.rows[+t.dataset.row][t.dataset.k]=t.type==='checkbox'?t.checked:t.value}
 else if(t.hasAttribute('data-bfphoto')&&t.files[0]){try{BF.photos=BF.photos||[];BF.photos.push(await readPhoto(t.files[0]));render(true)}catch(err){toast('That photo couldn’t be read')}}
 else if(t.hasAttribute('data-labphoto')&&t.files[0]){try{LAB.d.photo=await readPhoto(t.files[0]);render(true)}catch(err){toast('That photo couldn’t be read')}}
 else if(t.hasAttribute('data-restorefile')&&t.files[0]){const fr=new FileReader();fr.onload=()=>{$('#restoretxt').value=fr.result;checkBackup(fr.result)};fr.readAsText(t.files[0])}});
/* A half-written batch note or recipe is kept too, so closing the app never loses a word. */
for(const k of ['input','change','click'])document.addEventListener(k,()=>{if(BF||LAB||S.wip)save()});
/* Text boxes grow with what's in them, so nothing she writes is cut off. */
const grow=t=>{t.style.height='auto';t.style.height=Math.min(900,t.scrollHeight+4)+'px'};
document.addEventListener('input',e=>{const t=e.target;if(t.tagName==='TEXTAREA'&&t.id!=='restoretxt')grow(t);
 if(t.id==='q'){Q=t.value;$('#qx').hidden=!Q;$$('#fchips .chip').forEach(b=>b.setAttribute('aria-pressed',!Q&&b.dataset.k===FC));$('#sres').innerHTML=flavorResults()}
 else if(t.id==='th-r')onThermo(t,false);
 else if(t.dataset.price!=null){if(t.dataset.price==='bru'){S.prices._bru=+t.value;save()}else setPlan({price:+t.value});$('#cpv').textContent=money(+t.value);const b=batchCost(R(CR));$('#csplit').innerHTML=splitBar({ing:b.per,cup:cupCost(),you:+t.value-b.per-cupCost()},+t.value,t.dataset.price==='bru'?'on each one':'a scoop')}
 else if(t.dataset.num){setPlan({[t.dataset.num]:+t.value,touched:true});$('#v-'+t.dataset.num).textContent=t.dataset.num==='price'?money(+t.value):t.value;$('#nums').innerHTML=numsHTML(planOf())}
 else if(t.dataset.money){const p=planOf(),o={...p[t.dataset.money]},v=parseFloat(String(t.value).replace(/[^\d.]/g,''));o[t.dataset.n]=v>0?v:0;setPlan({[t.dataset.money]:o});const n=$('#nums');if(n)n.innerHTML=numsHTML(planOf());const s=$('#starttot');if(s)s.textContent=money(planNums(planOf()).start)}
 else if(t.dataset.plan)setPlan({[t.dataset.plan]:t.value});
 else if(t.dataset.gd){const d=gDraft(),k=t.dataset.gd;d[k]=k==='price'?+t.value:t.value;if(k==='price'){$('#g-pv').textContent=money(d.price);$('#g-split').innerHTML=gSplit(d.price)}else $$('#gst-b .gopt').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d[k]));gCan()}
 else if(t.dataset.menu){curMenu()[t.dataset.menu]=t.value;repaintMenu()}
 else if(t.dataset.treat!=null){const x=curMenu().treats[+t.dataset.treat];x[t.dataset.k]=t.dataset.k==='p'?Math.max(0,parseFloat(String(t.value).replace(/[^\d.]/g,''))||0):t.value;repaintMenu()}
 else if(t.dataset.bf!=null&&t.type!=='checkbox')BF[t.dataset.bf]=t.value;
 else if(t.dataset.lab&&t.type!=='checkbox')LAB.d[t.dataset.lab]=t.value;
 else if(t.dataset.row!=null&&t.type!=='checkbox')LAB.d.rows[+t.dataset.row][t.dataset.k]=t.value;
 else if(t.dataset.st!=null)LAB.d.steps[+t.dataset.st][t.dataset.k]=t.value});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.form,fd=new FormData(f),num=x=>parseFloat(String(x||'').replace(',','.').replace(/[^\d.]/g,''));
 if(k==='shopadd'){const t=String(fd.get('t')||'').trim();if(!t)return;S.shop.items.push({id:uid('s'),src:null,name:t,amt:0,unit:'',cat:catOf(t),key:'custom|'+t.toLowerCase()});save();render(true);setTimeout(()=>$('#shop-t')?.focus(),30)}
 if(k==='newtimer'){const m=num(fd.get('m'));if(!(m>0)){toast('Enter the minutes');return}unlockAudio();addTimer(String(fd.get('l')||'').trim()||m+'-minute timer',m);refreshTimersUI();f.reset()}
 if(k==='scalec'){let v=num(fd.get('f'));if(!(v>0)){toast('Enter a number like 1.5');return}v=Math.min(4,Math.max(.25,v));const rid=(/^#r-(.+)$/.exec(location.hash)||[])[1];S.scale[rid]=v;save();closeSheet();render(true)}
 if(k==='price'){const v=num(fd.get('p'));if(!(v>=0)){toast('Enter a price like 5.99');return}S.prices[f.dataset.k]=v;save();closeSheet();render(true)}
 if(k==='money'){const n=String(fd.get('n')||'').trim().slice(0,80);if(!n)return;const key=f.dataset.key,o={...planOf()[key]};if(!(n in o))o[n]=0;setPlan({[key]:o});render(true)}
 if(k==='gteam'||k==='team'){const n=String(fd.get('n')||'').trim().slice(0,40);if(!n)return;if(k==='gteam'){const d=gDraft();if(d.team.length<12&&!d.team.includes(n))d.team.push(n);gRe();setTimeout(()=>$('#g-name')?.focus(),30)}else{const l=planOf().team.slice();if(l.length<12&&!l.includes(n))l.push(n);setPlan({team:l});render(true)}}
 if(k==='guest'){const n=String(fd.get('g')||'').trim().slice(0,80);if(!n)return;const g=planOf().guests.slice();if(!g.includes(n))g.push(n);setPlan({guests:g});render(true)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#scrim')){closeSheet();return}if(e.key==='Tab'&&$('#scrim')){const f=$$('#scrim button,#scrim a[href],#scrim input,#scrim select,#scrim textarea').filter(x=>x.offsetParent);if(f.length){const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||!f.includes(document.activeElement))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
 if(($('.guide')||$('.finish'))&&!$('#scrim')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.key==='ArrowRight'&&moveQuick('next'))e.preventDefault();if(e.key==='ArrowLeft'&&moveQuick('back'))e.preventDefault()}});

/* Swipe right for the last step, left for the next one once this one is done. */
let quickTouch=null;
document.addEventListener('pointerdown',e=>{quickTouch=null;if(!activeQuick()||!e.isPrimary||!['touch','pen'].includes(e.pointerType)||e.clientX<24||!e.target.closest?.('.g-body')||e.target.closest('input,select,textarea,.th-track'))return;quickTouch={id:e.pointerId,x:e.clientX,y:e.clientY,i:S.session.i}});
document.addEventListener('pointercancel',()=>{quickTouch=null});
document.addEventListener('pointerup',e=>{const t=quickTouch;quickTouch=null;if(!t||!activeQuick()||e.pointerId!==t.id||S.session.i!==t.i)return;
 if(quickSwipeBack(t.x,t.y,e.clientX,e.clientY)){if(moveQuick('back'))swallow=Date.now()+350}
 else if(quickSwipeBack(e.clientX,t.y,t.x,e.clientY)){if(moveQuick('next'))swallow=Date.now()+350}});
addEventListener('visibilitychange',()=>{if(document.hidden){stopNarration();flush()}else{tick();if($('.guide')&&S.session)keepAwake(!guideStep(R(S.session.rid),S.session.i).rest)}});
addEventListener('pagehide',()=>{stopNarration();flush()});

/* ============ boot ============ */
(async()=>{
 document.documentElement.style.setProperty('--awn',AWNING());
 await load();
 const u=new URL(location.href);if(u.searchParams.get('christmas')==='opened'){S.gift.opened=true;S.onb=true;flag(OPENED,true);flush();u.searchParams.delete('christmas');history.replaceState(null,'',u.pathname+u.search+u.hash)}
 launch();render();setInterval(tick,500);
 /* An iPhone only unlocks sound during a tap, so once she knows Bella, the voice library is ready before she taps. */
 if(S.prefs.bellaMet&&canTalk())setTimeout(()=>loadSDK().catch(()=>{}),1500);
 /* Ask the phone to keep her recipes. Safari considers this for Home Screen apps. */
 if(!EMBED&&navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
 if('serviceWorker' in navigator&&!EMBED&&window.isSecureContext&&/^https?:$/.test(location.protocol)){try{const sw=navigator.serviceWorker;let touched=false,stale=false;addEventListener('pointerdown',()=>{touched=true},{once:true});
  /* Only this app's own offline copy (a 12-character stamp) can be showing an old version. A newer one that lands while the logo or
     the home page is up, untouched, is shown right away. It never interrupts the gift or a recipe; those get it at the next launch. */
  try{stale=!!sw.controller&&(await caches.keys()).some(k=>/^churned-[0-9a-f]{12}$/.test(k))}catch(e){}
  sw.addEventListener('controllerchange',()=>{if(stale&&!touched&&($('.splash')||route()==='home'))location.reload()});sw.register('sw.js',{updateViaCache:'none'}).catch(()=>{})}catch(e){}}
 if(await findExtras()&&/^#(gift-1|r-|about)/.test(location.hash))render(true);
})();
