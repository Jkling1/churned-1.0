/* Every recipe cooks the way the first batch does: ingredients laid out on the counter, then short lines to tap with a picture that answers.
   The quantities, times and temperatures still come from the recipe itself. The checks compare each friendly step with the original. */

const {STEPS,friendly,hasPod,steepBits,iconFor}=(()=>{
/* ---------- steps many recipes share, recognised by their exact wording ---------- */
const CHURN_CORE='Churn in your prepared ice cream maker until it reaches soft-serve consistency — usually 20–30 minutes, but texture and your machine’s instructions come first. Never fill past the max fill line; divide the base into batches if needed.';
const FREEZE_CORE='Cover and freeze at 0°F or colder for 4–6 hours, until firm.';
const SAME={
 'Combine {cream} heavy cream and {milk} whole milk in a medium saucepan. Warm gently to 150–160°F — steaming, never boiling.':{t:'Warm the cream & milk',scene:'warm',acts:['Pour {cream} heavy cream into a medium saucepan.','Pour in {milk} whole milk.','Heat gently until steaming, not boiling.'],tok:['1','2','4'],temp:'150–160'},
 'In a separate bowl, whisk {yolks} egg yolks with {sugar} granulated sugar and {salt} fine sea salt until smooth.':VANILLA['Whisk the yolks'],
 'Slowly ladle about a cup of the warm dairy into the yolks while whisking constantly. Repeat once more, then pour the tempered yolks back into the saucepan.':VANILLA['Temper the yolks'],
 'Stir continuously over gentle heat until the custard reaches 170–175°F and lightly coats the spatula. Do not let it boil.':VANILLA['Cook the custard'],
 'Pour the custard through a fine-mesh sieve into a clean, heatproof bowl.':{t:'Strain the custard',scene:'strain',acts:['Set a fine-mesh sieve over a clean, heatproof bowl.','Pour the custard through it.']},
 [COOL]:VANILLA['Cool quickly']};
/* Recipes she copies or makes up. A step that is word for word one of ours looks exactly like ours; the ones the app writes for a
   new recipe are split into the same short lines. Anything she wrote herself stays in her words, one sentence to a line. */
const toks=x=>[...String(x).matchAll(/\{([^{}:]+)\}/g)].map(m=>m[1]);
function hers(s,r){const x=s.x,have=new Set(ingList(r).map(i=>i.id)),fits=v=>v&&v.acts.every(a=>toks(a).every(k=>have.has(k)));
 for(const o of RECIPES){const q=o.steps?.find(y=>y.x===x);if(!q)continue;const v=SCRIPTS[o.id]?.[q.t]||STEPS[o.id]?.[q.t];if(fits(v))return v}
 const even=(t,scene,acts,o)=>{const N={fruit:3,cocoa:3,amber:3,strain:2,yolks:3,custard:2,mixbowl:2,blend:2,warm:4,steep:3,sauce:3}[scene]||1;let had=0;return {t,scene,acts,tok:acts.map((_,k)=>{const to=Math.round((k+1)/acts.length*N),l=[];while(had<to)l.push(++had);return l.join(' ')}),...o}},each=(t,f)=>t.split(/, (?=\{)| and (?=\{)/).map(f);let m;
 if(m=/^Simmer (\{fruit\} .+?) with (\{fsugar\} sugar), stirring, until about (\{w:\d+\}) remains\.$/.exec(x))return even(s.t,'fruit',[`Put ${m[1]} and ${m[2]} in a saucepan.`,'Simmer it, stirring.',`Stop when about ${m[3]} remains.`]);
 if(x==='Cool slightly and blend with {lemon} lemon juice.')return even('Purée the fruit','blend',['Let the fruit cool slightly.','Blend it with {lemon} lemon juice until smooth.']);
 if(/^Warm \{milk\} whole milk with \{sugar\} granulated sugar and \{salt\} fine sea salt,? /.test(x))return even('Dissolve the sugar','warm',['Pour {milk} whole milk into a saucepan.','Add {sugar} granulated sugar and {salt} fine sea salt.','Warm it, stirring until dissolved.'],{tok:['1','2','4']});
 if(x==='Remove from the heat and whisk in {cream} heavy cream.')return even('Add the cream','custard',['Take the pan off the heat.','Whisk in {cream} heavy cream.']);
 if(x==='Cool, blend with the fruit purée, then whisk in {cream} heavy cream.')return even('Bring it together','mixbowl',['Let the milk cool.','Blend it with the fruit purée.','Whisk in {cream} heavy cream.']);
 if(m=/^While the custard is warm, blend in (\{paste\} .+?) until smooth\.$/.exec(x))return even(s.t,'blend',[`Add ${m[1]} while the custard is still warm.`,'Blend until smooth.']);
 if(m=/^While the base is still warm, blend in (.+) until smooth\.$/.exec(x))return even(s.t,'blend',[...each(m[1],y=>`Add ${y} to the warm base.`),'Blend until smooth.']);
 if(m=/^Add (.+) to the warm pan\. Take it off the heat and cover it\. (Steep it for 15 minutes, tasting early\.) (Strain it.*)$/.exec(x)){const a=each(m[1],y=>`Add ${y} to the warm pan.`),e=sentences(m[2]+' '+m[3].replace(', then rewarm it gently','. Rewarm it gently'));return even('Let it steep','steep',[...a,'Take it off the heat and cover it.',...e],{tok:[...a.map(()=>''),'1 2','3',...e.slice(1).map(()=>'')]})}
 if(m=/^Stir (.+) into the warm cream and milk\.$/.exec(x))return even(s.t,'mixbowl',each(m[1],y=>`Stir ${y} into the warm cream and milk.`));
 if(m=/^Stir (.+) into the cold base(, away from any heat)?\. Taste it before you churn\.$/.exec(x))return even(s.t,'mixbowl',[...each(m[1],y=>`Stir in ${y}${m[2]||''}.`),'Taste it before you churn.']);
 if(m=/^As soon as it’s churned, gently fold in (.+)\.$/.exec(x))return even(s.t,'mixbowl',['Start as soon as it’s churned.',...each(m[1],y=>`Gently fold in ${y}.`)]);
 if(m=/^Layer (.+) with the ice cream as you pack it\. Swirl only once or twice\.$/.exec(x))return even(s.t,'mixbowl',['Spoon some ice cream into your chilled container.',...each(m[1],y=>`Layer in ${y} as you pack it.`),'Swirl only once or twice.']);
 if(m=/^Finish each serving with (.+)\.$/.exec(x))return even(s.t,s.scene||'mixbowl',['Scoop or set out each serving.',...each(m[1],y=>`Top with ${y}.`)]);
 return null}
function friendly(s,r){const x=s.x||'';if(!x)return null;const own=!isCustom(r)&&STEPS[r.id]?.[s.t];if(own)return own;const mine=isCustom(r)&&hers(s,r);if(mine)return mine;if(SAME[x])return SAME[x];if(isBru(r))return null;
 if(x.includes(CHURN_CORE)){const [a,b]=x.split(CHURN_CORE).map(sentences),late=b.filter(y=>/final minute/i.test(y)),after=b.filter(y=>!/final minute/i.test(y)),acts=[...a,'Pour the cold base into your prepared machine. Stay below the max fill line.','Churn it, usually for 20–30 minutes.',...late,'Stop when it looks like soft serve.',...after],n=a.length;
  return {...VANILLA.Churn,acts,tok:[...a.map(()=>''),'1','2',...late.map(()=>''),'3',...after.map(()=>'')],soft:n+2+late.length}}
 if(x.endsWith(FREEZE_CORE)){const a=sentences(x.slice(0,-FREEZE_CORE.length)),usual=a.length===1&&/^Transfer to a chilled, freezer-safe container/.test(a[0]),pre=usual?[VANILLA.Harden.acts[0]]:a;return {...VANILLA.Harden,acts:[...pre,'Cover it.','Freeze at 0°F or colder for 4–6 hours, until firm.'],tok:[...pre.map((_,i)=>i?'':'1'),'2','3']}}
 const m=/^Cover and refrigerate for ((?:at least )?[\d–]+ hours)\./.exec(x);if(m){const more=sentences(x.slice(m[0].length));return {...VANILLA['Age the base'],acts:['Cover the bowl.',`Refrigerate it for ${m[1]}.`,...more],tok:['1','2',...more.map(()=>'')]}}
 return null}

/* ---------- the steps that belong to one recipe ---------- */
const pour2=(t,...acts)=>({t,scene:'warm',acts,tok:['1','2','4','']});
const milkSugar=(...more)=>pour2('Dissolve the sugar','Pour {milk} whole milk into a saucepan.','Add {sugar} granulated sugar and {salt} fine sea salt.',...more);
const cookFruit=(t,...acts)=>({t,scene:'fruit',acts});
const F=(t,scene,acts,o)=>({t,scene,acts,...o});
const STEPS={
 chocolate:{
  'Bloom the cocoa':F('Bloom the cocoa','cocoa',['Pour {milk} whole milk into a medium saucepan.','Add {cocoa} Dutch-process cocoa.','Whisk until completely smooth.']),
  'Warm the dairy':F('Add the cream','custard',['Pour {cream} heavy cream into the cocoa milk.','Warm it gently to 150–160°F.']),
  'Strain':F('Strain it over the chocolate','strain',['Put {choc} chopped dark chocolate in a heatproof bowl.','Strain the hot custard over it.']),
  'Melt in the chocolate':F('Melt in the chocolate','mixbowl',['Let the chocolate soften for about one minute.','Whisk until glossy and completely smooth.'])},
 strawberry:{
  'Reduce the strawberries':cookFruit('Cook down the strawberries','Weigh the empty saucepan and write it down.','Add {berries} strawberries and {fsugar} sugar.','Simmer, crushing and stirring, until about {w:200} remains.'),
  'Purée':F('Purée the strawberries','blend',['Let the strawberries cool slightly.','Blend them with {lemon} lemon juice until smooth.']),
  'Dissolve the sugar':milkSugar('Warm it to 120–140°F, stirring until dissolved.'),
  'Combine':F('Bring it together','mixbowl',['Let the milk cool.','Blend it with the strawberry purée.','Gently whisk in {cream} heavy cream.'])},
 pistachio:{'Blend in the pistachio':F('Blend in the pistachio','blend',['Add {paste} pistachio paste while the custard is still warm.','Blend until completely smooth.'])},
 hazelnut:{'Blend in the hazelnut':F('Blend in the hazelnut','blend',['Add {paste} hazelnut paste while the custard is warm.','Blend until smooth.','Stir in {van} vanilla extract.'])},
 espresso:{
  'Infuse the coffee':F('Let the coffee steep','steep',['Add {beans} cracked coffee beans.','Take the pan off the heat and cover it.','Leave it for 20 minutes.'],{tok:['','1 2','']}),
  'Strain and top up':F('Strain and top up','strain',['Strain out the beans, pressing gently.','Weigh the dairy and top it up to {w:700} with the extra milk.','Rewarm it to 150–160°F.'],{tok:['1 2','','']}),
  'Add vanilla':F('Add the vanilla','mixbowl',['Stir in {van} vanilla extract.'])},
 caramel:{
  'Warm the cream':F('Warm the cream','warm',['Pour {cream} heavy cream into a small saucepan.','Warm it to 150–160°F and keep it nearby.'],{tok:['1 2','4']}),
  'Cook the caramel':F('Cook the caramel','amber',['Put {csugar} sugar and {water} water in a deep saucepan.','Cook until deep amber, about 340–350°F.'],{warnFirst:true}),
  'Add the cream':F('Add the cream slowly','amber',['Take the pan off the heat.','Stream in the warm cream very gradually, whisking the whole time. It will bubble up violently.'],{warnFirst:true,tok:['1 2 off','3']}),
  'Add the milk':F('Add the milk','custard',['Whisk in {milk} whole milk and {salt} fine sea salt.','Rewarm it gently to 150–160°F.']),
  'Whisk the yolks':F('Whisk the yolks','yolks',['Put {yolks} egg yolks in a separate bowl.','Add the remaining {sugar} granulated sugar.','Whisk them together.']),
  'Add vanilla':F('Add the vanilla','mixbowl',['Stir in {van} vanilla extract.'])},
 stracciatella:{
  'Blend in the hazelnut':F('Blend in the hazelnut','blend',['Add {paste} hazelnut paste to the warm custard.','Blend until smooth.']),
  'Melt the chocolate':F('Melt the chocolate','cocoa',['Gently melt {choc} dark chocolate with {oil} coconut oil to 105–115°F.','Let it cool to about 90–95°F while it’s still fluid.'],{at:0,tok:['1 2 3','off']})},
 cherry:{
  'Reduce the cherries':cookFruit('Cook down the cherries','Put {cherries} cherries, {csugar} sugar and {lemon} lemon juice in a saucepan.','Simmer until about {w:180} remains.'),
  'Cool and chop':F('Cool and chop the cherries','mixbowl',['Let the cherries cool.','Chop them roughly.']),
  'Dissolve the sugar':milkSugar('Warm it, stirring until dissolved.'),
  'Combine':F('Bring it together','mixbowl',['Let the milk cool, then blend it with half of the cherries.','Whisk in {cream} heavy cream.','Keep the remaining cherries chilled.'])},
 raspberry:{
  'Make the ripple':cookFruit('Make the raspberry ripple','Put {rasp} raspberries, {rsugar} sugar and {rlemon} lemon juice in a small saucepan.','Simmer until about {w:130} remains.','Strain out the seeds if you like.','Cool it, then refrigerate it separately.'),
  'Add vanilla':F('Add the vanilla','mixbowl',['Stir in {van} vanilla extract.'])},
 blueberry:{
  'Make the blueberry swirl':cookFruit('Make the blueberry swirl','Put {blue} blueberries and {bsugar} sugar in a saucepan.','Cook it down until about {w:125} remains.','Let it cool separately.'),
  'Dissolve the sugar':milkSugar('Warm it until dissolved.'),
  'Blend the cheesecake base':F('Blend the cheesecake base','blend',['Blend the warm milk with {cc} softened cream cheese until smooth.','Whisk in {cream} heavy cream.']),
  'Add vanilla and lemon':F('Add the vanilla and lemon','mixbowl',['Stir {van} vanilla extract into the cold base.','Stir in {lemon} lemon juice.'])},
 lemon:{
  'Rub the zest into the sugar':F('Make the lemon sugar','mixbowl',['Finely grate the zest of {zest} lemons.','Add it to {sugar} granulated sugar.','Rub them together with your fingertips until fragrant.']),
  'Dissolve':pour2('Dissolve the lemon sugar','Pour {milk} whole milk into a saucepan.','Add the zest-sugar and {salt} fine sea salt.','Warm it, stirring until dissolved.'),
  'Add the cream':F('Add the cream','custard',['Take the pan off the heat.','Stir in {cream} heavy cream.','Strain it if you’d like a smooth base.'],{tok:['2','1','']})},
 peach:{
  'Reduce the peaches':cookFruit('Cook down the peaches','Put {peach} peaches, {psugar} sugar and {lemon} lemon juice in a saucepan.','Cook until about {w:200} remains.'),
  'Purée':F('Purée the peaches','blend',['Let the peaches cool.','Purée until smooth.']),
  'Dissolve the sugar':milkSugar('Warm it until dissolved.','Let it cool.'),
  'Combine':F('Bring it together','mixbowl',['Blend in the peach purée and {van} vanilla extract.','Whisk in {cream} heavy cream.']),
  'Optional Peach Melba sauce':F('Peach Melba sauce, if you like','mixbowl',['Press {rasp} raspberries through a sieve.','Stir in {powder} powdered sugar.','Refrigerate it.','Spoon it over the ice cream to serve.'])},
 pecan:{
  'Toast the pecans':F('Toast the pecans','bake',['Put {pecans} chopped pecans in a dry skillet.','Toast until fragrant.','Let them cool separately.']),
  'Brown the butter':F('Brown the butter','butter',['Melt {butter} unsalted butter.','Cook it, swirling, until the milk solids turn golden brown and smell nutty.'],{warnFirst:true}),
  'Blend in the brown butter':F('Blend in the brown butter','blend',['Add the brown butter to the warm custard, golden solids and all.','Add {van} vanilla extract.','Blend it in.'])},
 maple:{'Warm the dairy':F('Warm the cream, milk & maple','warm',['Pour {cream} heavy cream into a saucepan.','Pour in {milk} whole milk.','Add {maple} maple syrup.','Warm it gently to 150–160°F.'],{tok:['1','2','','4']})},
 pbcup:{'Blend in the peanut butter':F('Blend in the peanut butter','blend',['Add {pb} peanut butter to the warm custard.','Blend until smooth.'])},
 coconut:{
  'Toast the coconut':F('Toast the coconut','bake',['Put {shred} shredded coconut in a dry skillet.','Toast, stirring, until golden.','Let it cool.']),
  'Dissolve the sugar':pour2('Dissolve the sugar','Pour {milk} whole milk and {cmilk} coconut milk into a saucepan.','Add {sugar} granulated sugar and {salt} fine sea salt.','Warm it, stirring until dissolved.'),
  'Flavor the base':F('Flavor the base','mixbowl',['Optional: blend {w:25} of the toasted coconut into the base.','Whisk in {cream} heavy cream and {van} vanilla extract.'])},
 lavender:{
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream into a saucepan.','Pour in {milk} whole milk.','Add {lav} dried lavender.','Heat it to 150–160°F.']),
  'Steep the lavender':F('Let the lavender steep','steep',['Take the pan off the heat.','Steep for 5–10 minutes.','Taste it early. A subtle infusion is best.'],{tok:['1','','']}),
  'Strain and rewarm':F('Strain and rewarm','strain',['Strain out the lavender.','Rewarm the dairy to 150–160°F.'],{tok:['1 2','']}),
  'Add the honey':F('Add the honey','mixbowl',['Off the heat, stir in {honey} honey.'])},
 orange:{
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream into a saucepan.','Pour in {milk} whole milk.','Add the finely grated zest of {zest} oranges.','Add the seeds and pod of the vanilla bean ({bean}).','Heat it to 150–160°F.'],{tok:['1','2','','3','4']}),
  'Steep':F('Let it steep','steep',['Take the pan off the heat and cover it.','Leave it for about 15 minutes.'],{tok:['1 2','']}),
  'Rewarm':F('Rewarm it','custard',['Rewarm it gently to 150–160°F.']),
  'Strain':F('Strain the custard','strain',['Strain out the zest and vanilla pod.'],{tok:['1 2']})},
 banana:{
  'Caramelize the bananas':cookFruit('Caramelize the bananas','Put {banana} sliced bananas, {butter} butter and {bsugar} brown sugar in a pan.','Cook until caramelized.','Purée them and set aside.'),
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream and {milk} whole milk into a saucepan.','Whisk in {mpow} milk powder.','Warm it gently to 150–160°F.'],{tok:['1 2','','4']}),
  'Strain':F('Strain, then add the banana','strain',['Strain the custard.','Blend in the banana purée and {vanp} vanilla paste.'],{tok:['1 2','']}),
  'Add the bourbon':F('Add the bourbon','mixbowl',['Stir in {bourbon} bourbon, away from any heat.']),
  'Make the brûlée shards':F('Make the brûlée shards','amber',['Work on a heatproof surface, well away from the bourbon.','Melt {tsugar} sugar to amber.','Pour it thinly onto parchment and let it cool.','Break it into shards. Add them at serving.'],{warnFirst:true,tok:['','1 2','3 off','']})},
 keylime:{
  'Bake the crumble':F('Bake the crumble','bake',['Combine {graham} graham crackers, {cbutter} melted butter, {cbsugar} brown sugar and {csalt} salt.','Bake at 325°F until toasted.','Let it cool completely.']),
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream and {milk} whole milk into a saucepan.','Whisk in {mpow} milk powder and {zest} lime zest.','Warm it gently to 150–160°F.'],{tok:['1 2','','4']}),
  'Add lime and tequila':F('Add the lime and tequila','mixbowl',['Gradually whisk in {juice} Key lime juice and {van} vanilla.','Stir in {teq} tequila, away from any heat.'])},
 scarlet:{
  'Macerate the strawberries':F('Sugar the strawberries','mixbowl',['Toss {berries} strawberries with {fsugar} sugar.','Let them sit until juicy.']),
  'Reduce the strawberries':cookFruit('Cook down the strawberries','Simmer the fruit on its own until about {w:280} remains.','Purée and sieve it.','Cool it to 40°F or below.'),
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream and {milk} whole milk into a saucepan.','Whisk in {mpow} milk powder.','Warm it gently to 150–160°F.'],{tok:['1 2','','4']}),
  'Whisk the yolks':F('Whisk the yolks','yolks',['Put {yolks} egg yolks in a separate bowl.','Add {sugar} granulated sugar, {dext} dextrose and {salt} salt.','Whisk them together.']),
  'Finish the base':F('Finish the base','mixbowl',['Blend in the chilled strawberry purée, {ljuice} lime juice and {lzest} lime zest.','Stir in {rum} white rum, away from any heat.'])},
 midnight:{
  'Warm the dairy':F('Warm the cream & milk','warm',['Pour {cream} heavy cream into a medium saucepan.','Pour in {milk} whole milk.','Heat it to 160°F.'],{tok:['1','2','4']}),
  'Infuse the mint':F('Let the mint steep','steep',['Add {leaves} washed peppermint leaves.','Take the pan off the heat and cover it.','Begin tasting after 5 minutes.','Strain it as soon as it’s pleasantly minty.'],{tok:['','1 2','',''],tip:'Don’t wander off. Oversteeping can bring out grassy flavors.'}),
  'Whisk in the milk powder':F('Whisk in the milk powder','custard',['Whisk {mpow} skim milk powder, {dext} dextrose and {salt} fine salt into the minty cream.','Reheat it gently.'],{tok:['1','']}),
  'Whisk the yolks':F('Whisk the yolks','yolks',['Put {yolks} egg yolks in a separate bowl.','Add {sugar} cane sugar.','Whisk them together.']),
  'Strain':F('Strain the custard','strain',['Strain the custard into a clean, heatproof bowl.','Stir in {van} vanilla extract.'],{tok:['1 2','']}),
  'Prepare the chocolate':F('Melt the two chocolates','cocoa',['Gently melt {dark} of 70% dark chocolate and {semi} of 55% dark chocolate with {cbut} cocoa butter.','Let it cool to 90–95°F, keeping it fluid.'],{tok:['1 2 3','off']}),
  'Harden':F('Freeze until firm','tub',['Spoon it into a freezer-safe container.','Cover it.','Freeze for at least 4 hours, until firm.'],{tok:['1','2','3'],rest:true})},
 gingerbread:{
  'Warm the dairy':F('Warm the cream, milk & spice','warm',['Pour {cream} heavy cream into a saucepan.','Pour in {milk} whole milk.','Add {ginger} ground ginger, {cinn} cinnamon and {cloves} ground cloves.','Warm it gently to 150–160°F.'],{tok:['1','2','','4']}),
  'Add molasses and vanilla':F('Add the molasses and vanilla','mixbowl',['Stir in {molasses} molasses.','Stir in {van} vanilla extract.'])},
 cookies:{'Add vanilla':F('Add the vanilla','mixbowl',['Off the heat, stir in {van} vanilla extract.'])}
};
for(const x of Object.values(STEPS))for(const v of Object.values(x))if(!v.tok){/* spread the lines evenly over what the picture can do */const n=v.acts.length,N={fruit:3,cocoa:3,amber:3,butter:3,strain:2,yolks:3,custard:2,mixbowl:2,blend:2,bake:2,warm:4,steep:3}[v.scene]||1;let had=0;v.tok=v.acts.map((_,k)=>{const to=Math.round((k+1)/n*N),l=[];while(had<to)l.push(++had);return l.join(' ')})}

/* ---------- pictures ---------- */
const hasPod=r=>ingList(r).some(i=>/vanilla bean/i.test(i.name));
const SPRIG=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C6-14 6-30 3-46" fill="none" stroke="#5E9A62" stroke-width="4" stroke-linecap="round"/><g fill="#8E6CC4">${[[-1,-46],[7,-42],[-2,-38],[8,-34],[0,-30],[9,-26]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="5.500" ry="4.500"/>`).join('')}</g></g>`;
const COFFEE=(x,y,a=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><ellipse rx="8" ry="5.800" fill="#4A2208"/><path d="M-6-1C-2 3 2-3 6 1" stroke="#A8713F" stroke-width="1.800" fill="none" stroke-linecap="round"/></g>`;
const steepBits=r=>ingList(r).some(i=>/mint leaves/i.test(i.name))?[[136,160,-40],[172,170,20],[206,158,-15],[232,168,50]].map(([x,y,a])=>MINTLEAF(x,y,a,.62)).join(''):/coffee/i.test(ingList(r).map(i=>i.name).join())?[[128,140,20],[150,150,-30],[172,138,10],[194,152,50],[214,140,-15],[232,150,25],[140,164,-10],[184,168,30],[206,166,-40]].map(p=>COFFEE(...p)).join(''):r.id==='lavender'||ingList(r).some(i=>/lavender/i.test(i.name))?SPRIG(130,170,30,.8)+SPRIG(180,172,-20,.8)+SPRIG(222,168,24,.8):'';
const FRUITC={strawberry:['#E8375F','#FF8FB0'],scarlet:['#D11F45','#FF7D98'],cherry:['#8E1538','#D0476F'],raspberry:['#D81E5B','#FF8FB0'],blueberry:['#5A48A6','#A294E0'],peach:['#FF9F52','#FFD0A0'],banana:['#D99A3C','#F6CE83']};
const BIT={strawberry:(x,y)=>`<path d="M${x-9} ${y-6}C${x-6} ${y-12} ${x+6} ${y-12} ${x+9} ${y-6}C${x+9} ${y+3} ${x+3} ${y+10} ${x} ${y+11}C${x-3} ${y+10} ${x-9} ${y+3} ${x-9} ${y-6}Z" fill="#F2385F"/><path d="M${x-6} ${y-9}l6 4 6-4-2-4h-8z" fill="#5EA65A"/>`,blueberry:(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#4D5FB8"/><circle cx="${x-2}" cy="${y-3}" r="3" fill="#8D9BE0"/>`,cherry:(x,y)=>`<circle cx="${x}" cy="${y}" r="9.500" fill="#A01540"/><circle cx="${x-3}" cy="${y-3}" r="2.500" fill="#E77A9B"/>`,peach:(x,y)=>`<path d="M${x-11} ${y+5}C${x-9} ${y-12} ${x+9} ${y-12} ${x+11} ${y+5}C${x+4} ${y} ${x-4} ${y} ${x-11} ${y+5}Z" fill="#FFB765"/><path d="M${x-8} ${y}C${x-5} ${y-8} ${x+5} ${y-8} ${x+8} ${y}" fill="none" stroke="#F0743E" stroke-width="2.500"/>`,banana:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="8" fill="#FFF0B8" stroke="#F2C94C" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="1.800" fill="#B98A3A"/>`,raspberry:(x,y)=>MINIRASP(x,y,1.100)};BIT.scarlet=BIT.strawberry;
const BITS=[[128,172],[151,173],[174,172],[197,173],[220,172],[139,157],[162,156],[186,157],[209,156],[151,142],[197,142]];
const simmer=(c,hi,bits)=>`${pan(`<g class="lq sm"><path d="M60 0c20-7 40 7 60 0s40-7 60 0 40 7 60 0 40-7 60 0V130H60z" fill="${c}"/><path d="M60 0c20-7 40 7 60 0s40-7 60 0 40 7 60 0 40-7 60 0" fill="none" stroke="${hi}" stroke-width="4"/><g class="bub" fill="${hi}"><circle cx="140" cy="16" r="4"/><circle cx="172" cy="26" r="5"/><circle cx="206" cy="14" r="4"/><circle cx="226" cy="28" r="3.500"/></g></g><g class="sb">${bits}</g>`,{x:-8})}${STEAM(170,78)}${FLAME(170,196)}`;
const lumps=(c,d)=>[[134,166,-8],[168,170,10],[204,166,-14],[150,148,16],[188,148,4]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-13" y="-9" width="26" height="18" rx="5" fill="${c}"/><path d="M-13 3h26v1a5 5 0 0 1-5 5H-8a5 5 0 0 1-5-5z" fill="${d}"/></g>`).join('');

/* Ingredients drawn by what they are, so a recipe she invents gets a counter too. The origin is the middle of the bottom. */
const dk=c=>mix(c,'#562302',.2);
const JAR=(c,lid='#fff')=>`<path d="M-19-44h38v36a8 8 0 0 1-8 8h-22a8 8 0 0 1-8-8z" fill="#fff"/><path d="M-14-32h28v23a4 4 0 0 1-4 4h-20a4 4 0 0 1-4-4z" fill="${c}"/><path d="M5-32h9v23a4 4 0 0 1-4 4H2c4-8 5-18 3-27z" fill="${dk(c)}"/><rect x="-22" y="-54" width="44" height="13" rx="5.500" fill="${lid}"/>`;
const VIAL=(c,cap='#562302')=>`<path d="M-7-56H7v10c0 6 9 8 9 18V-7a7 7 0 0 1-7 7H-9a7 7 0 0 1-7-7v-21c0-10 9-12 9-18z" fill="${c}"/><path d="M7-56v10c0 6 9 8 9 18V-7a7 7 0 0 1-7 7H4c5-14 5-36-2-46v-10z" fill="${dk(c)}"/><rect x="-9" y="-68" width="18" height="15" rx="4" fill="${cap}"/><rect x="-16" y="-28" width="32" height="16" fill="#FFF8EA"/>`;
const TALL=(c,cap)=>`<path d="M-6-74H6v18c0 6 11 9 11 20V-7a7 7 0 0 1-7 7h-20a7 7 0 0 1-7-7v-29c0-11 11-14 11-20z" fill="${c}"/><path d="M6-74v18c0 6 11 9 11 20V-7a7 7 0 0 1-7 7H4c6-16 6-42-3-56v-18z" fill="${dk(c)}"/><rect x="-8" y="-82" width="16" height="13" rx="4" fill="${cap}"/><rect x="-17" y="-33" width="34" height="19" fill="#FFF8EA"/>`;
const TIN=c=>`<rect x="-17" y="-46" width="34" height="46" rx="7" fill="${c}"/><path d="M8-46h2a7 7 0 0 1 7 7V-7a7 7 0 0 1-7 7H4c6-14 7-32 4-46z" fill="${dk(c)}"/><rect x="-19" y="-52" width="38" height="12" rx="5" fill="#fff"/><g fill="#DDBE93"><circle cx="-7" cy="-46" r="1.800"/><circle cy="-46" r="1.800"/><circle cx="7" cy="-46" r="1.800"/></g><rect x="-11" y="-31" width="22" height="16" rx="5" fill="#FFF8EA"/>`;
const HEAP=(bits,c='#fff')=>`${bits}<path d="M-31-24h62c0 16-12 24-31 24s-31-8-31-24z" fill="${c}"/><path d="M31-24c0 16-12 24-31 24 13-4 18-12 18-24z" fill="${c==='#fff'?'#DDF2FF':dk(c)}"/>`;
const PILE=f=>HEAP([[-17,-25],[0,-26],[17,-25],[-9,-36],[9,-36]].map(p=>f(...p)).join(''));
const NUTS=(c,d)=>HEAP([[-18,-26,20],[-6,-28,-30],[7,-27,40],[19,-26,-10],[-12,-35,60],[1,-37,10],[13,-35,-40]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="8.500" ry="6" fill="${c}"/><path d="M-6 0h12" stroke="${d}" stroke-width="2" stroke-linecap="round"/></g>`).join(''),K.blue);
const POWDER=c=>`<path d="M-22-23C-19-42-9-45 0-45s19 3 22 22z" fill="${c}"/><path d="M4-45c11 1 16 7 18 22H8c2-8 0-16-4-22z" fill="${dk(c)}"/><path d="M-27-25h54c0 17-10 25-27 25s-27-8-27-25z" fill="${K.pink}"/><path d="M27-25c0 17-10 25-27 25 11-4 15-12 15-25z" fill="${K.pinkD}"/>`;
const BARC=(c,hi)=>`<g transform="rotate(-8)"><rect x="-26" y="-50" width="52" height="50" rx="6" fill="${c}"/>${[0,1,2].flatMap(i=>[0,1,2].map(j=>`<rect x="${-22+i*15.300}" y="${-46+j*14.700}" width="12.500" height="12" rx="3" fill="${hi}"/>`)).join('')}</g>`;
const CITRUS=(c,d,n=1)=>[...Array(Math.min(2,Math.max(1,n)))].map((_,i)=>`<g transform="translate(${n>1?i*26-13:0} -19) scale(${n>1?.86:1})"><circle r="20" fill="${c}"/><path d="M8-18.300a20 20 0 0 1-9 38.300C13 13 19-4 8-18.300z" fill="${d}"/><path d="M-11-7q2-6 8-7" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/><path d="M2-20q8-10 17-6-6 9-17 6z" fill="#5EA65A"/></g>`).join('');
const HALF=(c,d)=>`<g transform="translate(0 -22)"><circle r="22" fill="${d}"/><circle r="18.500" fill="#FFFBE8"/><circle r="16" fill="${c}"/><g stroke="#FFFBE8" stroke-width="2.600">${[0,45,90,135].map(a=>`<path d="M-16 0H16" transform="rotate(${a})"/>`).join('')}</g></g>`;
const STICK=c=>`<path d="M-32-27h50l14 7v15a5 5 0 0 1-5 5h-54a5 5 0 0 1-5-5z" fill="${c}"/><path d="M-32-27h50l14 7H-18z" fill="#FFF3B8"/><path d="M-18-20v20M-4-20V0M10-20V0" stroke="#E0AE3A" stroke-width="2"/><path d="M12-20h20v15a5 5 0 0 1-5 5H12z" fill="#fff"/>`;
const STACK=`${[0,1,2].map(i=>`<g transform="translate(${[-1,2,-2][i]} ${-i*16})"><rect x="-24" y="-7" width="48" height="7" rx="3.500" fill="#3A1C10"/><rect x="-21" y="-10" width="42" height="4" rx="2" fill="#fff"/><rect x="-24" y="-16" width="48" height="7" rx="3.500" fill="#4E2816"/></g>`).join('')}`;
const CRACKER=`${[[-6,-4,-8],[5,-2,7]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-19" y="-44" width="38" height="44" rx="4" fill="#D9974A"/><path d="M0-41v38M-16-22h32" stroke="#A9692A" stroke-width="2"/><g fill="#A9692A"><circle cx="-9" cy="-32" r="1.700"/><circle cx="9" cy="-32" r="1.700"/><circle cx="-9" cy="-11" r="1.700"/><circle cx="9" cy="-11" r="1.700"/></g></g>`).join('')}`;
const PBCUP=`${[[-15,0],[15,0],[0,-23]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-15-20h30l-4 20h-22z" fill="#5C2E17"/><path d="M-8-19l2 18M0-19v18M8-19l-2 18" stroke="#3F1D0D" stroke-width="2"/><ellipse cy="-20" rx="15" ry="5" fill="#7A4426"/><ellipse cy="-20" rx="6" ry="2" fill="#D99A4A"/></g>`).join('')}`;
const CAN=`<path d="M-19-52h38v46c0 8-38 8-38 0z" fill="#fff"/><path d="M8-52h11v46c0 4-8 6-15 6 4-14 6-34 4-52z" fill="#DDF2FF"/><ellipse cy="-52" rx="19" ry="6" fill="#B8CEDB"/><path d="M-19-38h38v22h-38z" fill="#7CC8A4"/><circle cy="-27" r="8.500" fill="#7A4426"/><circle cx="1" cy="-26" r="5.500" fill="#fff"/>`;
const BLOCK=`<rect x="-28" y="-34" width="56" height="34" rx="6" fill="#fff"/><path d="M14-34h8a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6h-8z" fill="#DDF2FF"/><rect x="-28" y="-25" width="42" height="15" fill="${K.blue}"/>`;
const GLASS=`<path d="M-17-48h34l-5 44a5 5 0 0 1-5 4H-7a5 5 0 0 1-5-4z" fill="#fff" fill-opacity=".75"/><path d="M-15-33h30l-3 28a4 4 0 0 1-4 3H-8a4 4 0 0 1-4-3z" fill="#8FD0F5"/>`;
const HONEY=`<path d="M-20-40h40c6 10 6 28 0 36a8 8 0 0 1-6 4h-28a8 8 0 0 1-6-4c-6-8-6-26 0-36z" fill="#F5A623"/><path d="M8-40h12c6 10 6 28 0 36a8 8 0 0 1-6 4H4c8-12 8-28 4-40z" fill="#D9820F"/><rect x="-22" y="-50" width="44" height="13" rx="5" fill="#FFF8EA"/><path d="M-10-24l10-6 10 6v10l-10 6-10-6z" fill="#FFD98C"/>`;
const NANA=`<path d="M-30-38C-28-8-4 6 28-4c4-2 4-8-1-9C4-14-14-24-20-42c-2-5-10-3-10 4z" fill="#FFD84D"/><path d="M-30-38C-28-8-4 6 28-4 2 0-18-12-24-40z" fill="#EFBE22"/><path d="M-29-40l2-9 7 1 1 8z" fill="#7A4426"/>`;
const PEACH=`<g transform="translate(-12 -19)"><circle r="19" fill="#FFB765"/><path d="M4-18.500C-6-8-6 8 4 18.500 16 15 20 4 18-6 15-14 10-18 4-18.500z" fill="#FF8F6B"/></g><g transform="translate(16 -16)"><circle r="16" fill="#FF9F6B"/><path d="M2-15.500C-5-6-5 7 2 15.700" fill="none" stroke="#E86F4A" stroke-width="2.500"/><path d="M0-15q7-10 15-5-5 8-15 5z" fill="#5EA65A"/></g>`;
const SHRED=HEAP([[-18,-27,20],[-8,-31,-40],[3,-28,70],[14,-30,10],[20,-26,-30],[-12,-38,50],[1,-39,-15],[12,-38,35]].map(([x,y,a])=>`<rect x="${x-9}" y="${y-2.500}" width="18" height="5" rx="2.500" transform="rotate(${a} ${x} ${y})" fill="#fff"/>`).join(''),'#A8683A');
const ICONS=[[/\b(jam|jelly|preserves?|curd|marmalade|compote)\b/,()=>JAR('#D81E5B',K.waf)],[/(caramel|butterscotch|fudge|dulce|toffee) ?(sauce|de leche)?$/,()=>JAR('#B5661B',K.pink)],[/basil|thyme|rosemary|sage|verbena|\btea\b|herb/,()=>`${MINTLEAF(-3,-4,-58,.8)}${MINTLEAF(3,-4,58,.8)}${MINTLEAF(0,-6,0,1.050)}<path d="M0-6V2" stroke="#37865B" stroke-width="4" stroke-linecap="round"/>`],[/mint leaves|fresh mint/,()=>`${MINTLEAF(-3,-4,-58,.8)}${MINTLEAF(3,-4,58,.8)}${MINTLEAF(0,-6,0,1.050)}<path d="M0-6V2" stroke="#37865B" stroke-width="4" stroke-linecap="round"/>`],[/cocoa butter/,()=>STICK('#F6E3B4')],[/55% dark/,()=>BARC('#5C2E17','#7F4727')],[/heavy cream|whipping cream/,()=>ITEM.cream,1],[/coconut milk/,()=>CAN],[/milk powder|powdered milk/,()=>POWDER('#FFFFFF')],[/extra for topping/,()=>GLASS.replace('#8FD0F5','#FFFFFF')],[/\bmilk\b/,()=>ITEM.milk,1],[/egg/,()=>ITEM.yolks,1],
 [/powdered sugar|dextrose/,()=>POWDER('#FFFFFF')],[/brown sugar/,()=>POWDER('#B9763A')],[/sugar/,()=>ITEM.rsugar],[/salt/,()=>ITEM.salt,1],
 [/vanilla bean/,()=>`<g transform="scale(.9)">${ITEM.bean}</g>`],[/vanilla/,()=>VIAL('#7A4426')],[/peppermint|mint/,()=>VIAL('#7CC8A4')],[/orange extract/,()=>VIAL('#F98A1F')],[/extract/,()=>VIAL('#EBAD67')],
 [/cocoa/,()=>POWDER('#6B3A22')],[/chocolate sandwich|cookie/,()=>STACK],[/peanut butter cup/,()=>PBCUP],[/chocolate/,()=>BARC('#3F1D0D','#5C2E17')],[/graham|cracker|biscuit/,()=>CRACKER],
 [/pistachio paste/,()=>JAR('#A9C77A')],[/hazelnut paste|praline/,()=>JAR('#B07A48')],[/peanut butter/,()=>JAR('#D99A4A',K.pink)],[/pistachio/,()=>NUTS('#A9C77A','#6F9148')],[/pecan/,()=>NUTS('#9C5A2C','#6B3614')],[/walnut/,()=>NUTS('#C9935A','#94602F')],[/hazelnut|almond|peanut|cashew|\bnuts?\b/,()=>NUTS('#C08048','#8A5426')],
 [/coffee|espresso/,()=>HEAP([[-18,-26,20],[-6,-28,-30],[7,-27,40],[19,-26,-10],[-12,-35,60],[1,-37,10],[13,-35,-40]].map(p=>COFFEE(...p,1.050)).join(''))],
 [/coconut oil/,()=>JAR('#FFFFFF','#7CC8A4')],[/coconut/,()=>SHRED],[/\boil\b/,()=>VIAL('#EFC94C')],
 [/strawberr/,()=>PILE((x,y)=>BIT.strawberry(x,y))],[/raspberr/,()=>ITEM.rasp],[/blueberr/,()=>PILE((x,y)=>BIT.blueberry(x,y))],[/blackberr/,()=>PILE((x,y)=>BIT.blueberry(x,y).replace('#4D5FB8','#4A2A5E'))],[/cherr/,()=>PILE((x,y)=>BIT.cherry(x,y))],[/peach|apricot|mango/,()=>PEACH],[/banana/,()=>NANA],
 [/lime juice/,()=>HALF('#B5D858','#6FA33A')],[/lime/,()=>CITRUS('#8BC24A','#6FA33A',2)],[/lemon juice/,()=>HALF('#FFE36B','#EFBE22')],[/lemon/,()=>CITRUS('#FFD84D','#EFBE22',2)],[/orange/,()=>CITRUS('#F98A1F','#E06F0B',2)],
 [/cream cheese|mascarpone/,()=>BLOCK],[/butter/,()=>STICK('#FFDF7E')],[/honey/,()=>HONEY],[/maple/,()=>TALL('#A8541C','#D01A56')],[/molasses/,()=>TALL('#3A1C10','#EBAD67')],[/bourbon|whiske?y/,()=>TALL('#C47A2C','#3A1C10')],[/rum/,()=>TALL('#DDEFF8','#D01A56')],[/tequila/,()=>TALL('#EFE3B0','#6FA33A')],[/liqueur|wine|vodka/,()=>TALL('#D9A7C7','#562302')],
 [/ginger/,()=>TIN('#E9B04A')],[/cinnamon/,()=>TIN('#B5622F')],[/clove/,()=>TIN('#7A4426')],[/nutmeg|cardamom|allspice|spice/,()=>TIN('#D08F45')],[/lavender/,()=>`${SPRIG(-14,0,-16)}${SPRIG(0,2,0,1.150)}${SPRIG(14,0,14)}<rect x="-13" y="-15" width="26" height="8" rx="4" fill="${K.pink}"/>`],[/water/,()=>GLASS]];
const PASTEL=['#FD7EAA','#8CCDF5','#EBAD67','#A9C77A','#B9A3E3'];
function iconFor(name,k=0){const n=String(name||'').toLowerCase(),f=ICONS.find(([re])=>re.test(n));return {svg:f?f[1]():JAR(PASTEL[k%PASTEL.length]),big:!!f?.[2]}}
/* The big things stand on the counter; whatever makes this flavor sits on the shelf above it. */
function pantry(r,on=''){const got=new Set(on.split(' ')),seen=new Set(),low=[],up=[];ingList(r).forEach((i,k)=>{const c=iconFor(i.name,k),key=c.svg;(c.big||i.id==='sugar'?low:up).push({id:i.id,big:c.big,svg:i.id==='sugar'&&!c.big?ITEM.sugar:c.svg,key})});
 for(const l of [low]){for(let i=l.length-1;i>=0;i--)if(/salt/.test(l[i].id)&&l.filter(x=>x.key===l[i].key).length>1&&seen.has(l[i].key))up.push(...l.splice(i,1));else seen.add(l[i].key)}
 while(up.length>8&&low.length<8)low.push(up.shift());
 const row=(l,x0,x1,y,most,w)=>{const step=(x1-x0)/Math.max(1,l.length),s=Math.min(most,step/w);return l.map((x,i)=>`<g transform="translate(${(x0+step*(i+.5)).toFixed(1)} ${y}) scale(${s.toFixed(3)})"><g class="it${got.has(x.id)?' on':''}" data-i="${esc(x.id)}">${x.svg}</g></g>`).join('')};
 return `${up.length?`<rect x="10" y="84" width="340" height="9" rx="4.500" fill="${K.waf}"/><path d="M46 93v13M314 93v13" stroke="${K.wafD}" stroke-width="7" stroke-linecap="round"/>${row(up,14,346,84,1.080,66)}`:''}${row(low,8,352,206,up.length?.92:1.150,68)}`}
Object.assign(SCENE,{pantry,
 fruit:r=>{const c=FRUITC[r.id]||FRUITC.raspberry,b=BIT[r.id]||BIT.raspberry;return simmer(c[0],c[1],BITS.map(p=>b(...p)).join(''))},
 cocoa:()=>simmer('#6B3A22','#A06A48',lumps('#4A2310','#33160A')),
 amber:()=>simmer('#C8701B','#F5B455',lumps('#FFFFFF','#DDF2FF')),
 butter:()=>simmer('#D9962F','#FFDF7E',lumps('#FFE99A','#F2C94C'))});
return {STEPS,friendly,hasPod,steepBits,iconFor}})();
