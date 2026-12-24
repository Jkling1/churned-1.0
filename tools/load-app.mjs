/* Loads the real app scripts, in the order index.html lists them, into a page-less sandbox. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const read=f=>fs.readFileSync(path.join(root,'dist',f),'utf8');
export function loadApp(storage={},hash=''){
 const fake=()=>({textContent:'',innerHTML:'',value:'',dataset:{},style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},focus(){},remove(){},setAttribute(){},getAttribute(){return ''},appendChild(){},addEventListener(){},querySelector(){return fake()},querySelectorAll(){return []},getBoundingClientRect(){return {left:0,top:0,width:0,height:0}},scrollIntoView(){},closest(){return null},getContext(){return null}});
 const els=new Map(),el=q=>/^\.(guide|finish|facade)|#scrim|^#ge$|#thermo|#tmr|#gobtn|\.act\.now|\.g-stage|#pgt/.test(q)?null:(els.get(q)??(els.set(q,fake()),els.get(q)));
 const c={console,scrollY:0,innerWidth:390,innerHeight:844,scrollTo(){},setTimeout:()=>0,clearTimeout(){},setInterval(){},addEventListener(){},requestAnimationFrame(){},cancelAnimationFrame(){},performance:{now:()=>0},matchMedia:()=>({matches:false}),
  localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{storage[k]=String(v)},removeItem:k=>{delete storage[k]}},sessionStorage:{getItem:()=>null,setItem(){}},location:{_h:hash,get hash(){return this._h},set hash(v){this._h=v&&v[0]!=='#'?'#'+v:v},protocol:'https:',href:'https://churned.example/'},
  history:{length:1,replaceState:(_,__,h)=>{const m=/#.*$/.exec(h||'');c.location.hash=m?m[0]:''},pushState(){},back(){}},
  document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){},createElement:fake,body:fake(),documentElement:fake(),activeElement:null,hidden:false},navigator:{},URL,URLSearchParams,TextEncoder,getComputedStyle:()=>({overflowY:'',visibility:''}),fetch:async()=>{throw new Error('no network in tests')}};
 c.window=c;c.self=c;c.top=c;c.globalThis=c;vm.createContext(c);
 const list=[...read('index.html').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
 for(const f of list){let code=read(f);if(f.endsWith('app.js'))code=code.slice(0,code.indexOf('/* ============ boot ============ */'))+`
  Object.assign(globalThis,{RECIPES,COLLECTIONS,LEGACY_IDS,V,GIFT,VANILLA,PRICE,THEMES,TPLS,PARTS,OPEN,SCENE,LOOK,ON,oldHash,legacyState,guideText,guideStep,guideView,cookSteps,moveQuick,quickSwipeBack,doAct,batchMade,startSession,sessions,hasProgress,sentences,fill,plain,ingList,fmtAmt,backupObj,
   addToShop,mergedShop,tLeft,addTimer,timerFor,search,render,launch,viewFor,checkBackup,doRestore,load,flush,migrate,cleanMenu,cleanPlan,cleanPrices,priceKey,costItem,batchCost,planNums,planOf,makeMenu,board,menuText,planText,recipeText,shopText,sceneFor,sceneSVG,factorLabel,thermoSay,STEPS,friendly,iconFor,SOUNDS,LETTER,EXTRAS,giftPage,SCRIPTS,TEXTURES,isBru,yieldTxt,equipFor,bruLogo,startLab:()=>newLab(),say,sayStep,sayMethod,sayIng,TOOLS,toolbox,stepNumber,match,OWNER,pickRecipe,screenNow,BELLA,PLACES,canBella,LEGS,EVENTS,TASTE,STOPS,END,GAME_D,cleanGame,kindOf,legOf,gNext,gKeep,spaceS,parkS,roadAt,boardSVG,gameAct,gameScreen,tasteOf,dayPicks,planProgress,uniformSVG,UNI,DREAMS,PITCH,SHOPCOST,panel:()=>document.querySelector('#gm-panel').innerHTML,settle:()=>{gBusy=false},luck:f=>{gRand=f},card:c=>{gCard=c},applyTpl,labToRecipe,lab:()=>LAB,read:()=>S,use:d=>S=migrate(d),N:DEF});`;
  vm.runInContext(code,c,{filename:f})}
 return c}
