/* Bella, the voice of Churned. Two ElevenLabs assistants on Jordan's account do the talking:
   helper  she can be talked to, and she can move the app with the tools below
   reader  she says the app's own words exactly as written, for the read-aloud buttons
   There is no secret key in here. Both only answer when Churned is opened from its own web address, and both have a daily limit.
   Nothing plays and nothing listens until somebody taps. */
/* on:false means coming soon: the scoop stays in the tab bar and says so, nothing calls ElevenLabs, and the phone's own voice reads aloud. Set it to true to bring her in. */
const BELLA={on:false,helper:'agent_9701majv45xnemdt4hdf4hyvfsje',reader:'agent_6601majv472vf22avam8qvkyhwbe',socket:'wss://api.elevenlabs.io/v1/convai/conversation?agent_id=',sdk:'voice/elevenlabs.js',resample:'voice/resample.js'};
I.mic=ic('<rect x="9" y="2.800" width="6" height="11.200" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.200"/>');
I.micoff=ic('<path d="M9 9.500V5.800a3 3 0 0 1 6 0V12M5.500 11.500a6.500 6.500 0 0 0 10.800 4.900M18.500 11.500c0 .800-.150 1.600-.420 2.300M12 18v3.200M4 3l16 18"/>');

/* ---------- how a person says it ---------- */
const SAYFR={'⅛':'an eighth','¼':'a quarter','⅓':'a third','½':'a half','⅔':'two thirds','¾':'three quarters','⅞':'seven eighths'};
const SAYU={tsp:'teaspoon',tbsp:'tablespoon',cup:'cup',oz:'ounce',qt:'quart',mL:'milliliter',ml:'milliliter',g:'gram'};
const UNITRE='tsp|tbsp|cups?|oz|qt|mL|ml|g';
function say(t){return plain(String(t??'')).replace(/\u00a0/g,' ')
 .replace(/(-?\d+)(?:\s*[–-]\s*(-?\d+))?°F(?:\s*·\s*[−-]?\d+(?:[–-][−-]?\d+)?°C)?/g,(m,a,b)=>`${a}${b?' to '+b:''} degrees Fahrenheit`)
 .replace(/\s*·\s*[−-]?\d+(?:\s*[–-]\s*[−-]?\d+)?°C/g,'').replace(/[−-](\d+) degrees/g,'minus $1 degrees').replace(/(\d+)\s*[–]\s*(\d+)/g,'$1 to $2')
 .replace(new RegExp(`(\\d+)([⅛¼⅓½⅔¾⅞])\\s*(${UNITRE})\\b`,'g'),(m,n,f,u)=>`${n} and ${SAYFR[f]} ${SAYU[u.replace(/^cups$/,'cup')]}s`)
 .replace(new RegExp(`([⅛¼⅓½⅔¾⅞])\\s*(${UNITRE})\\b`,'g'),(m,f,u)=>{const w=SAYU[u.replace(/^cups$/,'cup')],a=/^[aeiou]/.test(w)?'an':'a';return f==='½'?`half ${a} ${w}`:`${SAYFR[f]} of ${a} ${w}`})
 .replace(new RegExp(`(\\d[\\d,]*(?:\\.\\d+)?)\\s*(${UNITRE})\\b`,'g'),(m,n,u)=>{const w=SAYU[u.replace(/^cups$/,'cup')];return `${n} ${w}${n==='1'?'':'s'}`})
 .replace(/(\d+)([⅛¼⅓½⅔¾⅞])/g,(m,n,f)=>`${n} and ${SAYFR[f]}`).replace(/([⅛¼⅓½⅔¾⅞])/g,(m,f)=>SAYFR[f])
 .replace(/\bNo\.\s*0*(\d+)/g,'number $1').replace(/≈\s*/g,'about ').replace(/≤\s*/g,'at most ').replace(/×/g,' times').replace(/\s*&\s*/g,' and ').replace(/\s*—\s*/g,', ').replace(/\$(\d+)\.(\d\d)\b/g,(m,d,c)=>+c?`${d} dollar${d==='1'?'':'s'} and ${+c} cents`:`${d} dollars`).replace(/\$(\d[\d,]*)/g,(m,d)=>`${d} dollar${d==='1'?'':'s'}`).replace(/\b21\+/g,'adults only').replace(/\s+/g,' ').replace(/\s+([.,;:!?])/g,'$1').trim()}
const sayBatch=f=>f===.5?'half batch':f===1?'full batch':f===2?'double batch':say(frac(f)+' times the usual batch');
const sayIng=(r,f)=>ingList(r).map(x=>{const a=x.unit==='asneeded'||x.unit==='taste'?'':fmtAmt(x.amt*f,x.unit)+' ',y=/yolk/i.test(x.name)&&x.unit==='g'?', '+yolkCount(x.amt*f):'';return say(`${a}${x.name}${y}${x.unit==='asneeded'?', as needed':x.unit==='taste'?', to taste':''}${x.opt?', optional':''}`)+'.'});
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const endStop=s=>/[.!?]$/.test(s)?s:s+'.';
/* A temperature is only added when the step itself hasn't said it. */
function sayStep(r,i,f){const g=guideStep(r,i),head=`Step ${i+1} of ${g.N}.`;
 if(g.enjoy)return isBru(r)?'You made it. Tap the glass with your spoon and crack it.':'You made it. Put the cherry on top.';
 if(g.prep)return [head,'Gather your ingredients.',cap(sayBatch(f))+'.',...sayIng(r,f).map(cap)].join(' ');
 const body=g.acts.map(a=>endStop(say(fill(a,r,f)))),has=t=>body.join(' ').includes(say(fmtTemp(t,false)).replace(/ degrees.*/,''));
 return [head,endStop(say(g.t)),g.v?.warnFirst?say(g.warn):'',g.say?endStop(say(g.say)):'',...body,g.temp&&!has(g.temp)?`You want ${say(fmtTemp(g.temp,false))}.`:'',g.v?.warnFirst?'':say(g.warn||''),g.tip?say(g.tip):''].filter(Boolean).join(' ')}
const sayMethod=(r,f)=>r.steps.map((s,k)=>`${k?'':cap(sayBatch(f))+'. '}Step ${k+1}. ${endStop(say(s.t))} ${say(fill(s.x,r,f))}${s.temp&&!say(s.x).includes(say(fmtTemp(s.temp,false)).replace(/ degrees.*/,''))?` You want ${say(fmtTemp(s.temp,false))}.`:''}${s.warn?' '+say(s.warn):''}`);
const htmlText=h=>plain(String(h).replace(/<svg[\s\S]*?<\/svg>|<br\s*\/?>/g,' ').replace(/<\/(p|h\d|li|div|b)>/g,'. ')).replace(/([.!?,:])\s*\./g,'$1').replace(/\s+/g,' ').trim();
const leftWords=ms=>{const m=Math.ceil(ms/6e4),h=Math.floor(m/60),x=m%60;return ms<=6e4?Math.ceil(ms/1000)+' seconds':[h?`${h} hour${h===1?'':'s'}`:'',x?`${x} minute${x===1?'':'s'}`:''].filter(Boolean).join(' and ')};

/* ---------- what is on her screen ---------- */
const PLACES={home:['home','The home page: her next batch, the flavors in the case, and the doors to the business.'],flavors:['flavors','All the flavors, with a search box.'],brulee:['brulee','Ice Cream Brûlée: one she can tap to crack, the recipe, and the Brûlée Bar menu.'],business:['business','The business page: her business plan, the board game, menus, costs and the brand book.'],business_game:['game',''],written_plan:['plan','Her business plan, part by part.'],menus:['menus','Her menu boards.'],costs:['costs','Costs and prices, scoop by scoop.'],brand_book:['brand','The brand book: logo, colors, uniform, the trailer and the shop.'],shopping_list:['shop','Her shopping list.'],my_recipes:['mine','Her own recipes, favorites and notes.'],favorites:['favorites','Her favorite flavors.'],batch_journal:['journal','The journal of batches she has made.'],flavor_lab:['lab','The flavor lab, where she can invent a recipe.'],handbook:['about','The handbook: fixes for a bad batch, equipment, the pantry and settings.'],letter_from_jordan:['letter','The letter from Jordan.'],certificate:['cert','Her founding certificate.'],backup:['backup','The page for backing up her creamery.']};
const onCook=()=>{const m=/^(?:cook|quick)-(.+)$/.exec(route());return m&&S.session?.rid===m[1]?R(m[1]):null};
const onRecipe=()=>onCook()||R((/^(?:r|costs|newbatch)-(.+)$/.exec(route())||[])[1])||null;
function screenNow(){const h=route()||'home',c=onCook();
 if(c){const g=guideStep(c,S.session.i);return g.enjoy?`The last page for ${say(c.title)}: it's done.`:`The cooking screen for ${say(c.title)}, ${sayBatch(S.session.f)}, step ${g.i+1} of ${g.N}, ${say(g.t)}.${g.timer?` This step has a ${g.timer>=60&&g.timer%60===0?g.timer/60+' hour':g.timer+' minute'} timer.`:''}`}
 const r=/^r-/.test(h)&&onRecipe();if(r)return `The recipe page for ${say(r.title)}, ${sayBatch(factor(r.id))}.`;
 if(h==='game')return typeof gameScreen==='function'?gameScreen():'The Road to Opening Day.';
 const p=Object.values(PLACES).find(x=>x[0]===h);if(p)return p[1];
 if(/^plan-/.test(h)){const x=PARTS.find(y=>'plan-'+y[0]===h);return x?`Her business plan, the part called ${x[1]}.`:'The finished business plan.'}
 const k=Object.hasOwn(COLLECTIONS,h)&&COLLECTIONS[h];if(k)return `The ${say(k.name)} collection.`;return h.startsWith('menu')||h.startsWith('board')?'One of her menu boards.':'A page of the app.'}

/* ---------- finding the recipe she means ---------- */
const FILLER=new Set(['the','a','an','one','my','our','ice','recipe','flavor','flavour','batch','with','and','of','for','please','some','that','this','it','on','screen','page','again','first']);
function pickRecipe(q){const words=norm(q).split(/[^a-z0-9]+/).filter(Boolean),here=onRecipe();let w=words.filter(x=>!FILLER.has(x));
 if(!w.length)return here?[here]:[];const only=w.filter(x=>x!=='cream');if(only.length)w=only;
 const all=ALL(),hit=(a,b)=>a===b||a.length>3&&b.length>3&&(a.replace(/(ies|y|es|s)$/,'')===b.replace(/(ies|y|es|s)$/,'')||a.length>4&&lev(a,b)<=1);
 const exact=all.filter(r=>norm(r.title).split(/[^a-z0-9]+/).filter(x=>x&&x!=='and').join(' ')===words.filter(x=>x!=='and').join(' '));if(exact.length)return exact;
 const s=all.map(r=>{const t=norm(r.title).split(/[^a-z0-9]+/).concat((r.alt||[]).flatMap(x=>norm(x).split(/[^a-z0-9]+/)));return {r,n:w.filter(x=>t.some(y=>hit(x,y))||hit(x,norm(r.id))).length,id:w.some(x=>hit(x,norm(r.id)))}}).filter(x=>x.n).sort((a,b)=>b.n-a.n||b.id-a.id);
 if(!s.length){const f=search(w.join(' ')).res;return f.length===1?f:f.slice(0,4)}
 const top=s.filter(x=>x.n===s[0].n),ids=top.filter(x=>x.id);return (ids.length===1?ids:ids.length?ids:top).map(x=>x.r)}
function oneRecipe(q){const l=pickRecipe(q);if(l.length===1)return l[0];throw new Pick(l.length?`More than one matches: ${l.slice(0,5).map(r=>say(r.title)).join(', ')}. Ask which one she means.`:`No recipe here matches "${String(q??'').slice(0,60)}".`)}
class Pick extends Error{}

/* ---------- the things she can do ---------- */
const READ=t=>'READ THIS: '+t;
const factsOf=r=>{const f=factor(r.id),a=[...(r.allergens||[])];return [`${say(r.title)}, ${sayBatch(f)}, ${say(yieldTxt(r,f))}.`,a.length?`Allergens listed: ${a.join(', ').toLowerCase()}.`:'No allergens listed.',r.alcohol?'Contains alcohol. Adults only.':'No alcohol.',r.caffeine?'Contains caffeine.':''].filter(Boolean).join(' ')};
function needCook(){let r=onCook();if(!r&&S.session&&R(S.session.rid)){r=R(S.session.rid);go((r.id==='vanilla'&&!S.gift.done?'quick-':'cook-')+r.id)}if(!r)throw new Pick('She is not cooking anything right now. Ask what she wants to make, then use churned_start_cooking.');return r}
let restAsked='';
const TOOLS={
 churned_open_page({page}){const p=Object.hasOwn(PLACES,String(page))&&PLACES[page];if(!p)throw new Pick('There is no page called '+String(page).slice(0,40)+'.');go(p[0]);return 'Opened. '+screenNow()},
 churned_open_recipe({recipe}){const r=oneRecipe(recipe);go('r-'+r.id);return `Opened ${isIdea(r)?`${say(r.title)}. It is only an idea so far, with no steps to cook yet.`:factsOf(r)}`},
 churned_look_up_recipe({recipe,part}){const r=oneRecipe(recipe||''),c=onCook()===r,f=c?S.session.f:factor(r.id);if(isIdea(r))return `${say(r.title)} is only an idea so far. It would have ${r.components.map(say).join(', ')}. It has no amounts or steps yet.`;
  if(part==='ingredients')return `${say(r.title)}, ${sayBatch(f)}. ${sayIng(r,f).map(cap).join(' ')}`;
  if(part==='method')return `${say(r.title)}, method. ${sayMethod(r,f).join(' ')}`;
  if(part==='notes')return [...(r.notes||[]),...(r.serve||[]).map(x=>'To serve: '+x)].map(x=>endStop(say(x))).join(' ')||'This recipe has no extra notes.';
  if(part==='cost'){const b=batchCost(r),bru=isBru(r),p=bru?bruPrice():planOf().price;return say(`${r.title} costs about ${money(Math.round((b.per+cupCost())*100)/100)} ${bru?'each':'a scoop'} to make, cup included. She charges ${money(p)}. The prices are estimates she can change on the costs page.`)}
  return factsOf(r)+(r.steps?` ${r.steps.length} steps.${isBru(r)?' About 7 hours, mostly chilling.':''}`:'')},
 churned_find_recipes({words}){const {res,note}=search(String(words||'')),l=res.filter(r=>!isIdea(r));if(!l.length)return `Nothing in the app matches ${String(words||'that').slice(0,60)}.`;return `${l.length} match${l.length===1?'':'es'}: ${l.slice(0,8).map(r=>say(r.title)+(r.alcohol?' (adults only)':'')).join(', ')}${l.length>8?', and more':''}.${note?' '+say(note):''}`},
 churned_start_cooking({recipe}){const r=oneRecipe(recipe||'');if(isIdea(r)||!(r.steps||[]).length)return `${say(r.title)} has no steps yet, so it can't be cooked. She can work it out in the flavor lab.`;startSession(r.id);go((r.id==='vanilla'&&!S.gift.done?'quick-':'cook-')+r.id);restAsked='';return 'Opened. '+screenNow()+(r.alcohol?' It contains alcohol, adults only.':'')},
 churned_cooking_step({action}){const r=needCook(),ss=S.session,g=guideStep(r,ss.i),key=r.id+'/'+ss.i;
  if(action==='ingredients')return READ(`${cap(sayBatch(ss.f))}. ${sayIng(r,ss.f).map(cap).join(' ')}`);
  if(action==='back'){if(!moveQuick('back'))return 'She is already on the first step.';return READ(sayStep(r,S.session.i,ss.f))}
  if(action==='mark_done'){if(g.enjoy)return 'There is nothing left to do. The batch is finished.';if(!quickComplete(ss,ss.i))moveQuick('complete');const n=guideStep(r,ss.i+1);return `Step ${ss.i+1} is done. Next is ${n.enjoy?'the best part':say(n.t)}.`}
  if(action==='next'){if(g.enjoy)return 'That was the last step. The batch is finished.';
   if(g.rest&&restAsked!==key){restAsked=key;const t=timerFor(key),wait=t&&t.state==='run'?`The timer still has ${leftWords(tLeft(t))} left. `:'';return `Do not move on yet. This step is a wait: ${g.acts.map(a=>endStop(say(fill(a,r,ss.f)))).join(' ')} ${wait}Ask her if it has had its full time. If she says yes, use next again.`}
   if(!quickComplete(ss,ss.i))moveQuick('complete');moveQuick('next');return READ(sayStep(r,S.session.i,ss.f))}
  if(action==='whats_left'){const d=doneActs(ss,ss.i),l=g.prep?ingList(r).filter(x=>!S.checks[r.id]?.[x.id]).map(x=>say(x.name)):g.acts.filter((_,k)=>!d.includes(k)).map(a=>say(fill(a,r,ss.f)));return l.length?READ('Still to do: '+l.map(endStop).join(' ')):'Everything in this step is ticked. She can say next.'}
  return READ(sayStep(r,ss.i,ss.f))},
 churned_timer({action,minutes,label}){const run=S.timers.filter(t=>t.state!=='done'),name=t=>say(t.label),find=()=>{const w=norm(label||'').split(/[^a-z0-9]+/).filter(x=>x&&!FILLER.has(x)&&x!=='timer');return w.length?run.filter(t=>w.some(x=>norm(t.label).includes(x))):run};
  if(action==='check'){const done=S.timers.filter(t=>t.state==='done');return run.length||done.length?[...run.map(t=>`${name(t)}: ${leftWords(tLeft(t))} left${t.state==='pause'?', paused':''}.`),...done.map(t=>`${name(t)}: time's up.`)].join(' '):'No timers are running.'}
  if(action==='stop'){const l=find();if(!l.length)return 'No timer like that is running.';if(l.length>1)return `More than one is running: ${l.map(name).join(', ')}. Ask which one to stop.`;const n=name(l[0]);tAct(l[0].id,'del');return `Stopped the timer for ${n}.`}
  let m=+minutes;const r=onCook();
  if(!(m>0)&&r){const g=guideStep(r,S.session.i),key=r.id+'/'+S.session.i;if(!g.timer)return 'This step has no set time. Ask her how many minutes she wants.';const old=timerFor(key);if(old&&old.state==='run')return `It is already running, with ${leftWords(tLeft(old))} left.`;addTimer(r.title+', '+g.timerLabel.toLowerCase(),g.timer,key);refreshStepTimer();return `Timer started: ${leftWords(g.timer*6e4)}, ${say(g.timerLabel)}.`}
  if(!(m>0))return 'Ask her how many minutes she wants.';if(m>1440)return 'Timers go up to 24 hours.';const t=addTimer(String(label||'').slice(0,60).trim()||(m>=1?`${+m.toFixed(1)}-minute timer`:'Short timer'),m);refreshTimersUI();return t?`Timer started: ${leftWords(m*6e4)}${label?', '+say(label):''}.`:'That timer could not be started.'},
 churned_shopping_list({action,item,recipe}){const open=()=>mergedShop().filter(i=>!S.shop.checked[i.key]),count=()=>{const n=open().length;return `${n} thing${n===1?'':'s'} left on the list.`},redraw=()=>{if(!onCook()&&route()!=='game')render(true)};
  if(action==='add_item'){const t=String(item||'').trim().slice(0,80);if(!t)return 'Ask her what to add.';S.shop.items.push({id:uid('s'),src:null,name:t,amt:0,unit:'',cat:catOf(t),key:'custom|'+t.toLowerCase()});save();redraw();return `Added ${say(t)}. ${count()}`}
  if(action==='add_recipe'){const r=oneRecipe(recipe||item||''),n=addToShop(r.id,factor(r.id),false);redraw();return `Added ${n} ingredients for ${say(r.title)}, ${sayBatch(factor(r.id))}. ${count()}`}
  if(action==='check_off'){const w=norm(item).split(/[^a-z0-9]+/).filter(x=>x&&!FILLER.has(x)),l=open().filter(i=>w.length&&w.every(x=>norm(i.name).includes(x.replace(/s$/,''))));if(!l.length)return `Nothing on the list matches ${String(item||'that').slice(0,60)}.`;if(l.length>1)return `More than one matches: ${l.map(i=>say(i.name)).join(', ')}. Ask which one.`;S.shop.checked[l[0].key]=true;save();redraw();return `Checked off ${say(l[0].name)}. ${count()}`}
  const l=open();return l.length?READ(l.map(i=>cap(say(`${i.custom&&!i.amt?'':fmtAmt(i.amt,i.unit)+' '}${i.name}`))+'.').join(' ')):'The shopping list is empty.'},
 churned_read_aloud({what,recipe}){if(what==='letter_from_jordan'){go('letter');return READ(say(htmlText(LETTER)))}
  if(what==='business_plan'){const pr=planProgress();if(!pr.done)return 'The business plan is still blank. She can write it on the business plan page, or play it as a game.';go('plan-read');return READ(say(planText().replace(/^[A-Z][A-Z ]+$/gm,x=>cap(x.toLowerCase())).replace(/\n+/g,'. ').replace(/([.!?:,])\. /g,'$1 ')).slice(0,3500))}
  if(what==='recipe_method'){const c=onCook(),r=recipe?oneRecipe(recipe):c||onRecipe();if(!r)return 'Ask her which recipe.';if(!r.steps?.length)return `${say(r.title)} has no steps yet.`;const f=c===r?S.session.f:factor(r.id);return READ(sayMethod(r,f).join(' '))}
  const c=onCook();if(c)return READ(sayStep(c,S.session.i,S.session.f));const r=/^r-/.test(route())&&onRecipe();if(r&&r.steps)return READ(`${factsOf(r)} ${say(r.desc||'')}`);if(route()==='letter')return READ(say(htmlText(LETTER)));
  const t=say(($('#main')?.innerText||'').replace(/\n+/g,'. ').replace(/([.!?:,])\. /g,'$1 '));return t?READ(t.slice(0,1800)):screenNow()},
 churned_handbook({question}){const book=[...TROUBLE.map(x=>[...x,'fix']),...BRU_FIX.map(([h,t])=>['Ice Cream Brûlée, '+h.toLowerCase(),t,'fix']),...GUIDE,...CONST,...Object.entries(PANTRY).map(([k,v])=>['Pantry, '+k.toLowerCase(),v.join(', ')+'.']),['Equipment',EQUIP.base.join(', ')+'.'],['Freezer bowl',FREEZER],['The Churned Constitution',CONST.map(x=>x[0]).join(' ')]],syn={icy:'icy',ice:'icy',crystals:'icy',hard:'hard',soft:'soft',melty:'soft',runny:'loose',loose:'loose',grainy:'grainy',curdled:'curdled',scrambled:'grainy',lumpy:'grainy',bitter:'bitter',burnt:'bitter',burned:'bitter',bowl:'freezer',churn:'churn',top:'glass',sugar:'sugar'},w=norm(question).split(/[^a-z0-9]+/).filter(x=>x.length>2&&!FILLER.has(x)&&!/^(ice|cream|what|when|why|how|does|did|need|came|out|went|too|very)$/.test(x)).flatMap(x=>syn[x]&&syn[x]!==x?[x,syn[x]]:[x]);
  const bru=/brul|glass|torch|ramekin|crack|sugar\w* (top|crust|shell|lid|layer)/.test(norm(question))||isBru(onRecipe()),s=book.filter(([h])=>bru||!/Brûlée/.test(h)).map(([h,t,k])=>{const H=norm(h),T=norm(t);return {h,t,k,n:w.reduce((a,x)=>a+(H.includes(x)?5:T.includes(x)?1.5:0),0)*(k?1.4:1)*(H.includes('brulee')===bru?1.3:1)}}).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,3);
  return s.length?s.map(x=>`${endStop(say(x.h))} ${say(x.t)}`).join(' ')+(s[0].k?' These are general causes, not a sure diagnosis.':''):'The handbook does not cover that. The handbook page has fixes, equipment and the pantry.'},
 churned_where_am_i(){return screenNow()+' '+TOOLS.churned_timer({action:'check'})}
};
/* Every tool answers with a sentence, even when something goes wrong, so she can explain it. */
let byBella=0;
const toolbox=()=>Object.fromEntries(Object.entries(TOOLS).map(([k,fn])=>[k,async a=>{byBella=Date.now();try{return await fn(a||{})}catch(e){if(e instanceof Pick)return e.message;console.error(e);return 'That did not work. She can tap it on the screen instead.'}finally{byBella=Date.now()}}]));

/* ---------- reading aloud in her voice ---------- */
let RD=null;
const canBella=()=>BELLA.on&&!EMBED&&S.prefs.bella!==false&&navigator.onLine!==false&&typeof WebSocket==='function'&&!!(window.AudioContext||window.webkitAudioContext)&&/^https?:$/.test(location.protocol);
function pcm(b64){const s=atob(b64),n=s.length>>1,o=new Float32Array(n);for(let i=0;i<n;i++){let v=s.charCodeAt(i*2)|(s.charCodeAt(i*2+1)<<8);if(v>32767)v-=65536;o[i]=v/32768}return o}
/* One short call for each part. The words travel as her opening line, so they come back exactly as written. */
const letters=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,60);
function fetchPart(text,on){let ws,got=0,rate=16000,quiet=0,over=false,full=false;const end=ok=>{if(over)return;over=true;clearTimeout(quiet);try{ws.close(1000)}catch(e){}on.end(ok&&got>0)},wait=ms=>{clearTimeout(quiet);quiet=setTimeout(()=>end(true),ms)};
 try{ws=new WebSocket(BELLA.socket+BELLA.reader,['convai'])}catch(e){setTimeout(()=>on.end(false));return {stop(){}}}
 wait(9000);ws.onopen=()=>ws.send(JSON.stringify({type:'conversation_initiation_client_data',conversation_config_override:{agent:{first_message:text}}}));
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
  if(m.type==='conversation_initiation_metadata')rate=+(/_(\d+)$/.exec(m.conversation_initiation_metadata_event?.agent_output_audio_format||'')||[])[1]||16000;
  else if(m.type==='ping')ws.send(JSON.stringify({type:'pong',event_id:m.ping_event?.event_id}));
  else if(m.type==='audio'&&m.audio_event?.audio_base_64){const d=pcm(m.audio_event.audio_base_64);if(d.length){got+=d.length;on.audio(d,rate)}wait(2600)}
  /* If anything but the app's own words comes back, stop and let the phone read it instead. */
  else if(m.type==='agent_response'){if(letters(m.agent_response_event?.agent_response)!==letters(text))end(false)}
  else if(m.type==='agent_response_complete'){full=true;wait(got?250:2600)}};
 ws.onerror=()=>end(full);ws.onclose=e=>end(full||e.code===1000);return {stop(){over=true;clearTimeout(quiet);try{ws.close(1000)}catch(e){}}}}
function bellaSpeak(parts,{onPart,onDone,onFail}){const n=narrationToken,C=window.AudioContext||window.webkitAudioContext;let ctx;try{ctx=new C()}catch(e){onFail(0);return}
 try{ctx.resume?.();if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 const nodes=new Set(),me=RD={at:0,part:null,timers:[],stop(){me.part?.stop();me.timers.forEach(clearTimeout);nodes.forEach(x=>{try{x.stop()}catch(e){}});ctx.close?.().catch?.(()=>{});if(RD===me)RD=null;try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}},live=()=>RD===me&&n===narrationToken,later=(t,fn)=>me.timers.push(setTimeout(()=>{if(live())fn()},Math.max(0,(t-ctx.currentTime)*1000)));
 const next=i=>{if(!live())return;if(i>=parts.length){later(me.at+.15,()=>{me.stop();onDone()});return}
  let first=true;me.part=fetchPart(parts[i],{audio(d,rate){if(!live())return;const b=ctx.createBuffer(1,d.length,rate);b.copyToChannel?b.copyToChannel(d,0):b.getChannelData(0).set(d);const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);const t=Math.max(ctx.currentTime+.09,me.at+(first&&i?.32:0));if(first){first=false;later(t,()=>onPart?.(i))}s.start(t);me.at=t+b.duration;nodes.add(s);s.onended=()=>nodes.delete(s)},
   end(ok){if(!live())return;if(ok)next(i+1);else later(me.at+.1,()=>{me.stop();onFail(i)})}})};
 next(0)}
/* The phone's own voice takes over wherever hers stops: offline, over the daily limit, or switched off. */
const phoneSpeak=speak;
speak=function(parts,onDone,onFail,onPart){if(!canBella()){phoneSpeak(parts,onDone,onFail,onPart);return}bellaSpeak(parts,{onPart,onDone,onFail:i=>phoneSpeak(parts.slice(i),onDone,onFail,k=>onPart?.(k+i))})};
const phoneStop=stopNarration;
stopNarration=function(){RD?.stop();phoneStop()};

/* ---------- talking with her ---------- */
const B={s:'off',c:null,muted:false,say:'',you:'',n:0,raf:0,hid:0};
const bellaHello=()=>{const c=onCook(),d=new Date(),r=/^r-/.test(route())&&onRecipe();if(c){const g=guideStep(c,S.session.i);return g.enjoy?'You did it. How does it taste?':`I'm here. You're on step ${g.i+1}, ${say(g.t).replace(/[.]$/,'')}. Want me to read it?`}
 return `${d.getMonth()===11&&d.getDate()===25?'Merry Christmas! It\'s':'Hi, it\'s'} Bella. ${r&&!isIdea(r)?`Want to make the ${say(r.title)}?`:route()==='game'?'Ready to drive?':'What are we making?'}`};
const TRY=()=>onCook()?['Read me this step','What’s next?','Start the timer','What are the ingredients?']:/^r-/.test(route())?['Read me the ingredients','Let’s make this one','Add it to my shopping list','What does a scoop cost?']:route()==='game'||/^plan|^business|^menus|^costs/.test(route())?['Take me to the game','What does a scoop of vanilla cost?','Read me my business plan','Show me the menus']:['Take me to the brûlée','What can I make with raspberries?','Let’s make the vanilla','Read me Jordan’s letter'];
let sdkP=null;
function loadSDK(){return sdkP??=new Promise((ok,no)=>{if(globalThis.ChurnedVoice){ok();return}const s=document.createElement('script');s.src=BELLA.sdk;s.onload=()=>globalThis.ChurnedVoice?ok():no(new Error('voice library'));s.onerror=()=>{sdkP=null;s.remove();no(new Error('voice library'))};document.head.appendChild(s)})}
function bellaSheet(why){const ex=TRY(),can=canTalk();sheet(`<div class="b-hi"><span class="b-orb" aria-hidden="true">${bellaOrb()}</span><h2>Ask Bella</h2></div><p class="lead" style="font-weight:600">${why||'She can open pages, read recipes out loud, set timers, and keep your place while your hands are messy.'}</p>
 ${can?`<button class="btn wide berry" data-act="bellago">${I.mic} Start talking</button><p class="fl" style="margin-top:22px">Or start with one of these</p><div class="chips wrapd">${ex.map(x=>`<button class="chip" data-act="bellago" data-say="${esc(x)}">${esc(x)}</button>`).join('')}</div><p class="soft small" style="margin-top:20px">Bella is an AI voice from ElevenLabs. She listens only while she’s open. Your words go to ElevenLabs so she can answer.</p>`:`<div class="note">${EMBED?'Bella needs the microphone and Churned’s own web address, so she can’t talk inside this preview. She works in the app itself.':navigator.onLine===false?'Bella needs the internet. When you’re back online, tap the scoop again. Everything else works without it.':'This browser can’t use the microphone, so Bella can’t talk here.'}</div><p class="fl" style="margin-top:22px">Things she can do</p><ul class="plain">${['Take you to any page','Read a step, a recipe or Jordan’s letter out loud','Move to the next step when you say “next”','Start and check timers','Add things to your shopping list'].map(x=>`<li>${x}</li>`).join('')}</ul>`}`,{label:'Ask Bella'})}
const canTalk=()=>BELLA.on&&!EMBED&&navigator.onLine!==false&&!!navigator.mediaDevices?.getUserMedia&&!!(window.AudioContext||window.webkitAudioContext);
const bellaOrb=()=>`<svg viewBox="-6 -8 286 232" focusable="false"><path d="${SCOOP}" fill="var(--sky)"/><path d="${SHINE}" fill="#fff"/><g transform="translate(76 58) scale(5.100)" fill="none" stroke="var(--choc)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.800" width="6" height="11.200" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.200"/></g></svg>`;
const bellaSoon=()=>sheet(`<div class="b-hi"><span class="b-orb" aria-hidden="true">${bellaOrb()}</span><h2>Bella</h2></div><p class="t3" style="font:600 25px/1.15 var(--fd);color:var(--berry);margin:10px 0 0">Coming soon.</p><p class="lead" style="font-weight:600;margin-top:10px">Bella will be your voice helper in the kitchen. You’ll be able to talk to her while your hands are messy, and she’ll read you the next step.</p><button class="btn wide berry" data-act="close" style="margin-top:22px">Can’t wait</button>`,{label:'Bella, coming soon'});
function bellaTap(){if(!BELLA.on){bellaSoon();return}if(B.s!=='off'){bellaEnd();return}if(!canTalk()||!S.prefs.bellaMet||!globalThis.ChurnedVoice){if(canTalk())loadSDK().catch(()=>{});bellaSheet();return}bellaStart()}
const FAILED=e=>{const m=String(e?.message||e||''),n=e?.name||'';if(/NotAllowed|Permission|Security/i.test(n+m))return ['Bella can’t hear you','Your phone is blocking the microphone for Churned. Close the app, open it again, and tap Allow when it asks. If it never asks, look in Settings, under Apps, Safari, Microphone.'];
 if(/NotFound|DevicesNotFound/i.test(n+m))return ['No microphone','This device doesn’t seem to have a microphone Bella can use.'];if(/quota|limit|credit|exceed|1008/i.test(m))return ['Bella is out of minutes','She’s used up her talking time for now. Reading aloud still works with your phone’s own voice.'];return ['Bella can’t get through','Check the internet and try again. Everything else in Churned still works.']};
async function bellaStart(ask1){if(B.s!=='off')return;stopNarration();closeSheet(true);const id=++B.n;try{globalThis.ChurnedVoice?.unlock()}catch(e){}
 Object.assign(B,{s:'calling',muted:false,say:'One moment…',you:'',c:null});bellaDock();
 try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
 try{await loadSDK();if(id!==B.n)return;let over=null;
  const c=await globalThis.ChurnedVoice.Conversation.startSession({agentId:BELLA.helper,connectionType:'websocket',useWakeLock:true,libsampleratePath:new URL(BELLA.resample,document.baseURI).href,connectionDelay:{default:0,android:1200},clientTools:toolbox(),
   dynamicVariables:{hello:ask1?'Okay.':bellaHello(),screen:screenNow(),today:new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}),recipes:ALL().filter(r=>!isDraft(r)).map(r=>say(r.title)+(isIdea(r)?' (idea only)':r.alcohol?' (adults only)':'')).join(', ').slice(0,2400)},
   onMessage:m=>{if(id!==B.n)return;if(m.source==='user'){B.you=m.message;B.s='thinking';clearTimeout(B.t);B.t=setTimeout(()=>{if(id===B.n&&B.s==='thinking'){B.s='listening';bellaPaint()}},7000)}else if(m.message)B.say=m.message;bellaPaint()},onModeChange:({mode})=>{if(id!==B.n||B.s==='off')return;B.s=mode==='speaking'?'talking':'listening';bellaPaint()},
   onAgentResponseCorrection:x=>{if(id===B.n&&x?.corrected_agent_response){B.say=x.corrected_agent_response;bellaPaint()}},onError:(m,x)=>{console.warn('Bella:',m,x||'')},onDisconnect:d=>{over=d;if(id===B.n)bellaGone(d)}});
  if(id!==B.n){c.endSession().catch(()=>{});return}if(over)return;B.c=c;if(!S.prefs.bellaMet){S.prefs.bellaMet=true;save()}if(B.s==='calling'){B.s='listening';B.say='';}bellaPaint();if(ask1)c.sendUserMessage(ask1);bellaPulse();
 }catch(e){if(id!==B.n)return;console.warn('Bella:',e);bellaOff();const [h,t]=FAILED(e);sheet(`<h2>${h}</h2><p class="lead">${t}</p><button class="btn wide" data-act="close">Okay</button>`,{label:h})}}
function bellaOff(){B.n++;cancelAnimationFrame(B.raf);const c=B.c;Object.assign(B,{s:'off',c:null,muted:false,say:'',you:''});if(c)c.endSession().catch(()=>{});$('#bella')?.remove();document.body.classList.remove('talking');bellaTab();try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
const bellaEnd=()=>{bellaOff();$('.nav .ask,.g-top [data-act=bella],.gm-top [data-act=bella]')?.focus({preventScroll:true})};
function bellaGone(d){const bad=d?.reason==='error',was=B.s;bellaOff();if(!bad)return;const [h,t]=FAILED(d.closeReason||d.message||'');if(was==='calling'||/minutes/.test(h))sheet(`<h2>${h}</h2><p class="lead">${t}</p><button class="btn wide" data-act="close">Okay</button>`,{label:h});else toast('Bella got cut off. Tap the scoop to call her back.',4200)}
function bellaMute(){if(!B.c)return;B.muted=!B.muted;B.c.setMicMuted(B.muted);bellaPaint()}
const SAYS={calling:'Calling Bella…',listening:'I’m listening',thinking:'Let me see…',talking:'Bella'};
function bellaDock(){let d=$('#bella');if(!d){d=document.createElement('section');d.id='bella';d.className='bella noprint';d.setAttribute('aria-label','Bella, the voice helper');d.innerHTML=`<span class="b-orb" aria-hidden="true">${bellaOrb()}</span><div class="b-txt"><b id="b-state" role="status"></b><p id="b-say"></p></div><button class="ib" data-act="bellamute" aria-pressed="false" aria-label="Mute the microphone"></button><button class="btn sm berry" data-act="bellaend">End</button>`;document.body.appendChild(d)}document.body.classList.add('talking');bellaPaint();bellaTab()}
function bellaPaint(){const d=$('#bella');if(!d)return;d.dataset.s=B.muted?'muted':B.s;const st=$('#b-state'),t=B.muted?'Microphone off':SAYS[B.s]||'';if(st.textContent!==t)st.textContent=t;const p=$('#b-say'),x=B.s==='thinking'?'“'+B.you+'”':B.say||(B.s==='listening'?`Try “${TRY()[0].toLowerCase().replace(/^what’s/,'what’s')}”`:'');if(p.textContent!==x)p.textContent=x;const m=$('[data-act=bellamute]',d);m.hidden=B.s==='calling';m.innerHTML=B.muted?I.micoff:I.mic;m.setAttribute('aria-pressed',B.muted);m.setAttribute('aria-label',B.muted?'Turn the microphone back on':'Mute the microphone')}
function bellaTab(){$$('[data-act=bella]').forEach(b=>{const on=B.s!=='off';b.classList.toggle('on',on);if(!BELLA.on)return;b.setAttribute('aria-label',on?'Stop talking to Bella':'Ask Bella');b.setAttribute('aria-pressed',on)})}
/* The scoop swells with whoever is speaking. */
function bellaPulse(){cancelAnimationFrame(B.raf);if(REDUCED())return;let v=0;const id=B.n,f=()=>{if(id!==B.n||!B.c)return;let x=0;try{x=B.s==='talking'?B.c.getOutputVolume():B.muted?0:B.c.getInputVolume()*.7}catch(e){}v+=(Math.min(1,x*2.200)-v)*.28;const o=$('#bella');if(o)o.style.setProperty('--lv',v.toFixed(3));B.raf=requestAnimationFrame(f)};f()}
/* If she taps around while they talk, Bella hears where she went. */
let toldAt='',toldT=0;
function bellaSaw(){bellaTab();if(!B.c)return;const s=screenNow();if(s===toldAt)return;toldAt=s;clearTimeout(toldT);if(Date.now()-byBella<900)return;toldT=setTimeout(()=>{if(B.c&&screenNow()===s)try{B.c.sendContextualUpdate('She tapped, and now her screen shows: '+s)}catch(e){}},700)}
addEventListener('visibilitychange',()=>{if(document.hidden)B.hid=Date.now();else if(B.s!=='off'&&B.hid&&Date.now()-B.hid>15000)bellaOff();if(document.hidden&&B.s!=='off')setTimeout(()=>{if(document.hidden&&B.s!=='off')bellaOff()},15000)});
addEventListener('pagehide',()=>{if(B.s!=='off')bellaOff()});
