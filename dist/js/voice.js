/* Bella, the voice of Churned. Two ElevenLabs assistants on Jordan's account do the talking:
   helper  she can be talked to, and she can move the app with the tools below
   reader  she says the app's own words exactly as written, for the read-aloud buttons
   There is no secret key in here. Both only answer when Churned is opened from its own web address, and both have a daily limit.
   Nothing plays and nothing listens until somebody taps. */
/* on:false means coming soon: the scoop stays in the tab bar and says so, nothing calls ElevenLabs, and the phone's own voice reads aloud. Set it to true to bring her in. */
const BELLA={on:true,helper:'agent_9701majv45xnemdt4hdf4hyvfsje',reader:'agent_6601majv472vf22avam8qvkyhwbe',socket:'wss://api.elevenlabs.io/v1/convai/conversation?agent_id=',sdk:'voice/elevenlabs.js',resample:'voice/resample.js'};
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
const PLACES={cookbook:['flavors','The cookbook: every flavor, with a search box.'],classics:['classics','The classics: vanilla, chocolate, strawberry, mint chip, cookies and cream, and more timeless flavors.'],signature_reserve:['reserve','The Signature Reserve: the grown-up flavors, and Midnight Mint.'],seasonal:['seasonal','The seasonal flavors.'],home:['home','The home page: her next batch, the flavors in the case, and the doors to the business.'],flavors:['flavors','All the flavors, with a search box.'],brulee:['brulee','Ice Cream Brûlée: one she can tap to crack, the recipe, and the Brûlée Bar menu.'],business:['business','The business page: her business plan, the board game, menus, costs and the brand book.'],business_game:['game',''],written_plan:['plan','Her business plan, part by part.'],menus:['menus','Her menu boards.'],costs:['costs','Costs and prices, scoop by scoop.'],brand_book:['brand','The brand book: logo, colors, uniform, the trailer and the shop.'],shopping_list:['shop','Her shopping list.'],my_recipes:['mine','Her own recipes, favorites and notes.'],favorites:['favorites','Her favorite flavors.'],batch_journal:['journal','The journal of batches she has made.'],flavor_lab:['lab','The flavor lab, where she can invent a recipe.'],handbook:['about','The handbook: fixes for a bad batch, equipment, the pantry and settings.'],letter_from_jordan:['letter','The letter from Jordan.'],certificate:['cert','Her founding certificate.'],backup:['backup','The page for backing up her creamery.']};
for(const [k,n] of PARTS)PLACES['plan_'+k]=['plan-'+k,`Her business plan, the part called ${n}.`];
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
 churned_cooking_step({action,step}){const r=needCook(),ss=S.session,g=guideStep(r,ss.i),key=r.id+'/'+ss.i;
  if(action==='ingredients')return READ(`${cap(sayBatch(ss.f))}. ${sayIng(r,ss.f).map(cap).join(' ')}`);
  if(action==='go_to'){const n=stepNumber(r,step);if(!(n>=1))return `There is no step like that. This recipe has ${g.N} steps: ${cookSteps(r).map((_,i)=>`${i+1}, ${say(guideStep(r,i).t).replace(/[.]$/,'')}`).join('; ')}.`;if(n>g.N)return `There are only ${g.N} steps.`;if(n-1!==ss.i){ss.was=ss.i;ss.i=n-1;ss.at=Date.now();save();render();focusQuickStep()}const text=sayStep(r,S.session.i,ss.f);return READ(n===g.N-1?text.replace(/^Step \d+ of \d+\./,`Step ${n}, the last one before you enjoy it.`):text)}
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
/* ---------- inventing a recipe together ---------- */
/* Bella and Shawn decide what goes in. The app supplies a base that already works and is cooked safely, puts each thing in at the
   right moment, works out the allergens, and saves it with her other recipes as a first try. */
const WHEN=['steep','blend_warm','stir_in_cold','fold_in','swirl','on_top'],BASES=['custard','eggless','fruit','chocolate','nut','brulee'],LIMIT={g:600,mL:400,tsp:12,tbsp:12,ct:40,pinch:6};
const HAS=[['Wheat',/cookie|graham|flour|\bcake|brownie|biscuit|pretzel|wafer|cracker|crust|cereal|bread|crumble|granola|waffle|donut|doughnut/],['Peanuts',/peanut/],['Almonds',/almond|marzipan|amaretto|frangipane/],['Pecans',/pecan|praline/],['Walnuts',/walnut/],['Hazelnuts',/hazelnut|nutella|gianduja/],['Pistachios',/pistachio/],['Cashews',/cashew/],['Macadamias',/macadamia/],['Soy',/\bsoy|miso/],['Sesame',/sesame|tahini|halva/],['Coconut',/coconut/]];
const BOOZE=/\b(bourbon|rum|whiske?y|tequila|mezcal|vodka|gin|brandy|cognac|liqueur|schnapps|amaretto|kahl[uú]a|baileys|irish cream|wine|champagne|prosecco|beer|stout|port|sherry|limoncello|cointreau|grand marnier)\b/;
const listOf=l=>l.length<2?l[0]||'':l.length===2?l.join(' and '):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
function inventRecipe({title,base,main_ingredient,idea,color,additions,change_current}){
 title=String(title||'').replace(/\s+/g,' ').trim().slice(0,60);if(!title)return 'It needs a name first. Ask her what to call it, or offer one.';if(!BASES.includes(base))return `Pick a base: ${BASES.join(', ')}.`;
 let adds=additions;if(typeof adds==='string'){try{adds=JSON.parse(adds)}catch(e){adds=[]}}adds=(Array.isArray(adds)?adds:[]).slice(0,12).map(x=>({name:String(x?.name||'').replace(/[{}<>]/g,'').replace(/\s+/g,' ').trim().slice(0,60),amt:+x?.amount,unit:Object.hasOwn(LIMIT,x?.unit)?x.unit:'g',when:WHEN.includes(x?.when)?x.when:'stir_in_cold'})).filter(x=>x.name);
 const main=String(main_ingredient||'').replace(/[{}<>]/g,'').replace(/\s+/g,' ').trim().slice(0,50);
 if((base==='fruit'||base==='nut')&&!main)return base==='fruit'?'Ask her which fruit.':'Ask her which nut.';if(!adds.length&&base!=='fruit'&&base!=='nut')return 'It needs at least one thing added to the base to make it hers. Ask what goes in it.';
 for(const a of adds){const n=a.name.toLowerCase();if(!(a.amt>0))return `How much ${say(a.name)}? Suggest an amount for one quart and send it again.`;if(a.amt>LIMIT[a.unit]||/\bsalt\b/.test(n)&&a.unit==='g'&&a.amt>6)return `That is too much ${say(a.name)} for one batch. Suggest less.`;
  if(/\begg(s| yolks?| whites?)?\b/.test(n))return 'Leave out extra eggs. The custard base already has yolks, and cooks them safely.'}
 const spirits=adds.filter(a=>BOOZE.test(a.name.toLowerCase())&&!/extract|flavou?ring/.test(a.name.toLowerCase())),ml=spirits.reduce((t,a)=>t+a.amt*({tsp:5,tbsp:15}[a.unit]||1),0);if(ml>60)return 'That is too much alcohol for it to freeze. Suggest 45 milliliters or less in all.';spirits.forEach(a=>{if(a.when==='steep'||a.when==='blend_warm')a.when='stir_in_cold'});
 const here=change_current?onRecipe():null;if(change_current&&!(here&&isCustom(here)))return 'The recipe on her screen is one of the originals, and those never change. Send it again without change_current to make her own.';
 newLab({title,desc:String(idea||'').replace(/\s+/g,' ').trim().slice(0,240),inspiration:'',accent:SWATCH[SWATCHN.findIndex(x=>x.toLowerCase()===String(color||'').toLowerCase())]||'#FD7EAA',collLabel:base==='brulee'?'My Brûlées':'My Creations'});applyTpl(base);
 const d=LAB.d,bru=base==='brulee';if(base==='fruit'){d.rows.find(r=>r.id==='fruit').name=main+', prepared';d.steps.forEach(s=>{s.x=s.x.replace(/\{fruit, prepared\} fruit/g,`{${main}, prepared} ${main}`)});d.steps[0].t='Cook down the '+main}if(base==='nut'){const p=/paste|butter/i.test(main)?main:main+' paste';d.rows.find(r=>r.id==='paste').name='unsweetened '+p;d.steps.forEach(s=>{s.x=s.x.replace(/\{unsweetened nut paste\} nut paste/g,`{unsweetened ${p}} ${p}`);if(/nut paste/.test(s.t))s.t='Blend in the '+p})}
 const G={steep:'Flavoring',blend_warm:'Flavoring',stir_in_cold:'Flavoring',fold_in:'Mix-ins',swirl:'Swirl',on_top:'Topping'},taken=new Set(d.rows.map(r=>r.name.toLowerCase()));
 adds.forEach((a,k)=>{if(bru&&(a.when==='fold_in'||a.when==='swirl'))a.when='on_top';if(bru&&a.when==='stir_in_cold')a.when='blend_warm';if(taken.has(a.name.toLowerCase()))a.name='extra '+a.name;taken.add(a.name.toLowerCase());d.rows.push({id:'n'+k,name:a.name,amt:a.amt,unit:a.unit,group:G[a.when],opt:false,note:''})});
 const of=w=>{const l=adds.filter(a=>a.when===w);return l.length?listOf(l.map(a=>`{${a.name}} ${a.name}`)):''},at=re=>d.steps.findIndex(s=>re.test(s.t)),put=(i,s)=>d.steps.splice(i<0?d.steps.length:i,0,{temp:'',timer:'',warn:'',...s});let t;
 if(t=of('steep')){if(bru)put(at(/^infuse/i),{t:'Add the flavor',x:`Stir ${t} into the warm cream and milk.`});else{const i=at(/^(warm the dairy|dissolve)/i);put(i+1,{t:'Let it steep',x:`Add ${t} to the warm pan. Take it off the heat and cover it. Steep it for 15 minutes, tasting early. Strain it${/custard|chocolate|nut/.test(base)?', then rewarm it gently to 150–160°F':''}.`,timer:15})}}
 if(t=of('blend_warm'))put(bru?at(/^strain/i):at(/^cool quickly/i),{t:'Blend in the flavor',x:`While the base is still warm, blend in ${t} until smooth.`});
 if(t=of('stir_in_cold'))put(at(/^churn/i),{t:'Flavor the cold base',x:`Stir ${t} into the cold base${spirits.length?', away from any heat':''}. Taste it before you churn.`});
 if(t=of('fold_in'))put(at(/^harden/i),{t:'Fold in the good stuff',x:`As soon as it’s churned, gently fold in ${t}.`});
 if(t=of('swirl'))put(at(/^harden/i),{t:'Swirl it',x:`Layer ${t} with the ice cream as you pack it. Swirl only once or twice.`});
 if(t=of('on_top'))put(-1,{t:'Top it',x:`Finish each serving with ${t}.`});
 const names=d.rows.map(r=>r.name.toLowerCase()).join(' | '),dough=/flour|cookie dough|cake mix|brownie mix/.test(names);d.allergens=['Milk',...(/yolk/.test(names)?['Eggs']:[]),...HAS.filter(([,re])=>re.test(names)).map(x=>x[0])];d.alcohol=spirits.length>0;
 const miss=labMissing();if(miss.length){LAB=null;return `It still needs ${listOf(miss)}.`}
 const r=JSON.parse(JSON.stringify(labToRecipe())),old=here,same=Object.values(S.custom).filter(x=>x.id!==old?.id&&norm(x.title)===norm(title)).length;if(same)r.title+=' '+(same+1);
 r.id=old?.id||uid('p');r.recolor=true;r.status='ready';r.createdAt=old?.createdAt||Date.now();r.updatedAt=Date.now();r.version=(old?.version||0)+1;r.notes=[`${OWNER} and Bella made this one up. It’s a first try that nobody has tested, so start with a small batch and write down how it goes.`,...(dough?['Raw flour isn’t safe to eat. Use heat-treated flour or edible cookie dough.']:[]),'Check the label on anything packaged for allergens.'];
 S.custom[r.id]=r;if(old){delete S.checks[r.id];if(S.session?.rid===r.id)S.session=null;delete S.parked[r.id]}save();LAB=null;go('r-'+r.id);if(!old)sprinkle(innerWidth/2,innerHeight*.4,70);
 return `${old?'Changed':'Saved'} ${say(r.title)}, and it is on her screen with her other recipes. It makes ${say(yieldTxt(r,1))} in ${r.steps.length} steps. In it: ${ingList(r).map(i=>say(`${fmtAmt(i.amt,i.unit)} ${i.name}`)).join('; ')}. Allergens listed: ${r.allergens.join(', ').toLowerCase()}.${r.alcohol?' It has alcohol in it, adults only.':''}${dough?' Tell her raw flour is not safe, so the flour must be heat-treated.':''} It is a first try that has not been tested.`}
TOOLS.churned_create_recipe=a=>inventRecipe(a||{});
/* Her words about a batch, saved the moment she says them. More about the same recipe on the same day joins the same page. */
TOOLS.churned_take_note=({recipe,went_well,changed,next_time,who_enjoyed,rating}={})=>{const r=oneRecipe(recipe||''),cook=onCook(),here=route(),t=x=>String(x??'').replace(/\s+/g,' ').trim().slice(0,4000),n={well:t(went_well),changed:t(changed),next:t(next_time),who:t(who_enjoyed)},star=Math.round(+rating);
 const stars=star>=1&&star<=5?star:0;if(!stars&&!Object.values(n).some(Boolean))return 'Ask her what she wants to write down.';
 const join=(a,b)=>!b?a:a?a+(/[.!?]$/.test(a)?' ':'. ')+b:b,busy=cook===r&&!guideStep(r,S.session.i).enjoy,old=[...S.batches].reverse().find(b=>b.rid===r.id&&b.date===todayISO());let b=old;
 if(old){for(const k in n)old[k]=join(old[k]||'',n[k]);if(stars)old.rating=stars;save();flush();if(!busy){go('batch-'+old.id);render(true)}}
 else{const ss=S.session,keep=BF;BF={rid:r.id,f:cook===r?ss.f:factor(r.id),date:todayISO(),status:busy?'progress':'completed',rating:stars,sub:{},photos:[],...n};b=BF;saveBatch();if(busy){S.session=ss;BF=keep&&keep.rid!==r.id?keep:null;save();flush();go(here)}}
 return `Saved in ${say(bno(b))}, ${say(r.title)}. ${[['well','What went well'],['changed','What she changed'],['next','Next time'],['who','Who enjoyed it']].filter(([k])=>n[k]).map(([k,l])=>`${l}: ${endStop(say(b[k]))}`).join(' ')}${stars?` ${stars} out of 5.`:''}`.slice(0,1500)};

const pauseFor=ms=>new Promise(ok=>setTimeout(ok,ms));
/* "step 1", "the last one", "the churning step", "where I was" */
const NUMS='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),ORD='- first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth'.split(' ');
function stepNumber(r,q){const t=norm(String(q??'')).trim(),N=cookSteps(r).length,w=t.split(/[^a-z0-9]+/).filter(Boolean);if(!w.length)return 0;
 if(/where (i|she|we) (was|were|left)|left off|i was on/.test(t))return (S.session.was??S.session.i)+1;if(w.includes('last')||w.includes('final'))return N-1;
 const d=/\d+/.exec(t);if(d)return +d[0];for(const x of w){if(NUMS.includes(x))return NUMS.indexOf(x);if(ORD.includes(x))return ORD.indexOf(x)}if(/begin|start|top/.test(t))return 1;
 const key=w.filter(x=>x.length>2&&!FILLER.has(x)&&x!=='step');let best=0,at=0;cookSteps(r).forEach((s,i)=>{const h=norm(guideStep(r,i).t+' '+s.t).split(/[^a-z0-9]+/),n=key.filter(x=>h.some(y=>near(x,y))).length;if(n>best){best=n;at=i+1}});return at}
const stem=x=>x.replace(/(ing|ies|ed|es|e|y|s)$/,''),near=(a,b)=>a===b||a.length>3&&b.length>3&&(stem(a)===stem(b)||a.length>5&&lev(a,b)<=1);

/* ---------- her hands: anything on the screen that can be tapped or filled in ---------- */
/* What she never does for anyone: erase, send, print, or talk over herself. Those stay a real tap. */
const HANDS_OFF=/^(rewrap|del\w*|\w*del|shopall|shopclear|shoprm|chkreset|resetprices|restore\w*|restart|unsign|export\w*|sharer?|share\w*|\w+share|print|notif|certimg|menuimg|hello|readstep|readmethod|g:again|g:fire)$/;
const layer=()=>$('#scrim .sheet')||$('#ge')||$('#app');
const bare=el=>{const c=el.cloneNode(true);c.querySelectorAll('svg,.sr,script,style').forEach(x=>x.remove());const t=[],go=n=>n.nodeType===3?t.push(n.data):n.childNodes?.forEach(go);go(c);return t.join(' ').replace(/\s+/g,' ').replace(/ ([.,!?:;)])/g,'$1').trim()};
const shown=el=>!!el.getClientRects().length&&!el.closest('[aria-hidden="true"],.bella,[hidden]')&&getComputedStyle(el).visibility!=='hidden';
const context=el=>{const b=el.closest('li,article,details,section,.sec,form');const h=b&&b.querySelector('h1,h2,h3,summary,b');return h&&!h.contains(el)&&!el.contains(h)?bare(h).slice(0,50):''};
const clean=t=>say(String(t).replace(/½×/,'half batch').replace(/^2×/,'double batch').replace(/^1×/,'full batch'));
function controls(){const l=layer();if(!l?.querySelectorAll)return [];return [...l.querySelectorAll('button,a[href],summary,input[type=checkbox]')].filter(e=>!e.disabled&&shown(e.type==='checkbox'?e.closest('label')||e:e)&&!/^bella/.test(e.dataset.act||'')).map(e=>{const box=e.type==='checkbox',t=e.getAttribute('aria-label')||bare(box?e.closest('label')||e:e),on=box?e.checked:e.getAttribute('aria-pressed');return {e,box,t:clean(t).slice(0,80),on:on===null?null:on===true||on==='true',c:context(e),no:HANDS_OFF.test(e.dataset.act||'')||e.classList.contains('danger')||e.target==='_blank'}}).filter(x=>x.t)}
function fields(){const l=layer();if(!l?.querySelectorAll)return [];return [...l.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea,select')].filter(e=>!e.disabled&&shown(e)&&e.id!=='typed'&&e.id!=='restoretxt').map(e=>{const f=e.closest('label,.fld'),s=f&&f.querySelector('span,b');return {e,t:say(e.getAttribute('aria-label')||(s?bare(s):'')||e.placeholder||e.id||'box').slice(0,60),c:context(e)}})}
const TAPWORDS=new Set(['the','a','an','to','on','of','for','button','tap','press','click','hit','please','it','that','this','my','me','one','box','option']);
const wordsOf=t=>norm(String(t||'')).split(/[^a-z0-9]+/).filter(Boolean).map(x=>NUMS.includes(x)?String(NUMS.indexOf(x)):x);
function match(list,q){const all=wordsOf(q),w=all.filter(x=>!TAPWORDS.has(x)),k=w.length?w:all;if(!k.length)return [];const flat=all.join(' ');
 const s=list.map(x=>{const t=wordsOf(x.t),c=wordsOf(x.c),hit=k.filter(a=>t.some(b=>near(a,b))).length,more=k.filter(a=>!t.some(b=>near(a,b))&&c.some(b=>near(a,b))).length;return {x,n:t.join(' ')===flat||t.join(' ')===k.join(' ')?9:hit?hit/k.length+more*.6/k.length-Math.min(.2,Math.max(0,t.length-hit)*.02)-(x.e.dataset?.act==='fav'&&!/favou?rit|heart/.test(flat)?.1:0):0}}).filter(a=>a.n>=.55).sort((a,b)=>b.n-a.n);
 if(!s.length)return [];const top=s.filter(a=>s[0].n-a.n<.015).map(a=>a.x),same=top.every(x=>x.t===top[0].t&&(x.e.getAttribute('href')||x.e.dataset.act)===(top[0].e.getAttribute('href')||top[0].e.dataset.act)&&x.e.dataset.id===top[0].e.dataset.id&&x.e.dataset.k===top[0].e.dataset.k);return same?[top[0]]:top}
const nameOf=x=>x.t+(x.c&&!x.t.includes(x.c)?`, under ${say(x.c)}`:'');
/* Let the page finish moving, then say what is there now. */
async function settled(old){await pauseFor(420);for(let i=0;i<32&&typeof gBusy!=='undefined'&&gBusy&&$('#gm');i++)await pauseFor(200);const h=$('#scrim .sheet h2'),tt=$('.toast'),t=tt===old?null:tt;return `${h?`A panel is open: ${endStop(say(bare(h)))} `:''}${t?`The app says: ${endStop(say(bare(t)))} `:''}${h?'':screenNow()}`.trim()}
async function press(e){e.scrollIntoView?.({block:'center',behavior:'auto'});const r=e.type==='checkbox'?e.closest('label')||e:e;r.classList.add('b-tap');await pauseFor(REDUCED()?60:300);r.classList.remove('b-tap');byBella=Date.now();e.click()}
Object.assign(TOOLS,{
 churned_see_screen(){const c=controls().filter(x=>!x.no),f=fields(),seen=new Set(),l=[];for(const x of c){const t=nameOf(x)+(x.on===null?'':x.on?' (on)':' (off)');if(!seen.has(t)){seen.add(t);l.push(t)}}
  return `${screenNow()}${l.length?` You can tap: ${l.slice(0,45).join('; ')}.`:''}${f.length?` Boxes to fill in: ${f.slice(0,14).map(x=>`${x.t}${x.e.value?` (now ${say(String(x.e.value)).slice(0,40)})`:' (empty)'}`).join('; ')}.`:''}`.slice(0,3200)},
 async churned_tap({name}){const l=match(controls(),name);if(!l.length){const c=[...new Set(controls().filter(x=>!x.no).map(nameOf))].slice(0,18);return `Nothing on this screen is called ${String(name||'that').slice(0,60)}.${c.length?` You can tap: ${c.join('; ')}.`:''}`}
  if(l.length>1)return `More than one matches: ${[...new Set(l.slice(0,6).map(nameOf))].join('; ')}. Ask which one.`;const x=l[0];if(x.no)return `${x.t} is one she has to tap herself, because it erases, sends, prints or plays something. Tell her where it is.`;
  const old=$('.toast');await press(x.e);const after=await settled(old),now=x.on!==null&&x.e.isConnected?(x.box?x.e.checked:x.e.getAttribute('aria-pressed')==='true')?` ${x.t} is on now.`:` ${x.t} is off now.`:'';return `Tapped ${endStop(x.t)}${now} ${after}`},
 async churned_fill_in({box,value,mode}){const all=fields(),l=all.length===1&&!match(all,box).length?all:match(all,box);if(!all.length)return 'There is nothing to fill in on this screen.';if(!l.length)return `No box is called ${String(box||'that').slice(0,60)}. The boxes here are: ${all.map(x=>x.t).join('; ')}.`;if(l.length>1)return `More than one box matches: ${l.slice(0,6).map(nameOf).join('; ')}. Ask which one.`;
  const {e,t}=l[0];let v=String(value??'').trim().slice(0,4000);if(e.tagName==='TEXTAREA'&&e.value.trim()&&mode!=='replace')v=e.value.trim()+(/[.!?:]$/.test(e.value.trim())?' ':'. ')+v;if(e.type==='range'||e.type==='number'){const n=parseFloat(v.replace(/[^\d.-]/g,''));if(!Number.isFinite(n))return `${t} needs a number.`;v=String(Math.min(e.max===''?Infinity:+e.max,Math.max(e.min===''?-Infinity:+e.min,n)))}
  if(e.tagName==='SELECT'){const o=match([...e.options].map(x=>({e:x,t:x.textContent,c:''})),v);if(o.length!==1)return `The choices for ${t} are: ${[...e.options].map(x=>say(x.textContent)).filter(Boolean).slice(0,30).join('; ')}.`;v=o[0].e.value}
  e.scrollIntoView?.({block:'center'});byBella=Date.now();e.value=v;for(const k of ['input','change'])e.dispatchEvent(new Event(k,{bubbles:true}));await pauseFor(250);const b=e.form&&e.form.querySelector('button:not([type=button])');const now=endStop(say((e.isConnected?String(e.value):v).slice(0,700))||'nothing'),k=e.dataset||{};save();return `${t} now says: ${now}${b?` Tap ${say(b.getAttribute('aria-label')||bare(b))} to add it.`:k.bf!=null?' It is kept. Tap Save batch when she is finished.':k.lab||k.row!=null||k.st!=null?' It is kept with her draft. Go on to the next part, or tap Save when she is finished.':k.plan||k.menu||k.num||k.treat!=null||k.money||k.gd?' Saved.':''}`},
 async churned_move({action}){const sh=$('#scrim');
  if(action==='close'||action==='back'){if(sh){if($('.sheet-x',sh))closeSheet();else $('#cb',sh)?.click();await pauseFor(250);return 'Closed. '+screenNow()}if($('#ge')){gIn();await pauseFor(500);return 'Closed. '+screenNow()}
   if(action==='close'&&onCook()){keepAwake(false);go('home');return 'Closed the recipe. Her place is saved. '+screenNow()}if(route()==='home')return 'She is already on the home page.';
   const h=route();back();await pauseFor(380);if(route()===h)go('home');return (action==='close'?'Closed. ':'Went back. ')+screenNow()}
  const box=sh?$('.sheet',sh):$('#gm')?$('#gm-panel'):stepScroller?.()||document.scrollingElement;if(!box?.scrollBy)return screenNow();const y=box.scrollTop,how=REDUCED()?'auto':'smooth';
  if(action==='top')box.scrollTo({top:0,behavior:how});else box.scrollBy({top:(action==='scroll_up'?-1:1)*(box.clientHeight||innerHeight)*.62,behavior:how});await pauseFor(REDUCED()?60:650);return Math.abs(box.scrollTop-y)<4?(action==='scroll_down'?'That is the bottom of the page.':'That is the top of the page.'):'Scrolled.'}
});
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
 return `${d.getMonth()===11&&d.getDate()===25?`Merry Christmas, ${OWNER}! It's`:`Hi ${OWNER}, it's`} Bella. ${r&&!isIdea(r)?`Want to make the ${say(r.title)}?`:route()==='game'?'Ready to drive?':'What are we making?'}`};
const TRY=()=>onCook()?['What’s next?','Go back to step one','Take me to the last step','Start the timer']:/^r-/.test(route())?['Read me the ingredients','Let’s make this one','Add it to my shopping list','What does a scoop cost?']:route()==='game'||/^plan|^business|^menus|^costs/.test(route())?['Spin the wheel','Go back','Read me my business plan','Show me the menus']:['Go to the cookbook','Take me to the brûlée','Let’s make the vanilla','What can I make with raspberries?'];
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
