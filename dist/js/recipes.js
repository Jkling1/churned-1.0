/* Churned — founding recipe database (Founding Edition, formulation v2026.1)
   Ingredient tuple: [id, amount, unit, name, opts]  unit: g | mL | tsp | ct | asneeded
   Step tokens: {id} = scaled amount of ingredient id, {w:200} = scaled weight in grams. */
const G=(name,items)=>({name,items:items.map(([id,amt,unit,n,o])=>Object.assign({id,amt,unit,name:n},o||{}))});

const COOL='Set the bowl in an ice-water bath and stir now and then until the base is 40°F or below.';
function tail(o={}){
  const s=[];
  s.push({t:'Cool quickly',x:(o.cool?o.cool+' ':'')+COOL,temp:'≤40'});
  if(o.afterCool)s.push(...o.afterCool);
  s.push({t:'Age the base',x:(o.ageText||'Cover and refrigerate for 4–12 hours.')+(o.age?' '+o.age:''),timer:o.ageMin||240,timerLabel:'Aging the base'});
  if(o.beforeChurn)s.push(...o.beforeChurn);
  s.push({t:'Churn',x:(o.preChurn?o.preChurn+' ':'')+'Churn in your prepared ice cream maker until it reaches soft-serve consistency — usually 20–30 minutes, but texture and your machine’s instructions come first. Never fill past the max fill line; divide the base into batches if needed.'+(o.churn?' '+o.churn:''),timer:25,timerLabel:'Churning'});
  s.push({t:'Harden',x:(o.pack?o.pack+' ':'Transfer to a chilled, freezer-safe container. ')+'Cover and freeze at 0°F or colder for 4–6 hours, until firm.',temp:'≤0',timer:240,timerLabel:'Hardening'});
  if(o.after)s.push(...o.after);
  return s;
}
function custard(o={}){
  const s=[];
  if(o.pre)s.push(...o.pre);
  s.push({t:o.warmT||'Warm the dairy',x:o.warm||'Combine {cream} heavy cream and {milk} whole milk in a medium saucepan. Warm gently to 150–160°F — steaming, never boiling.',temp:'150–160'});
  if(o.infuse)s.push({t:o.infuse.t,x:o.infuse.x,timer:o.infuse.timer||o.infuse.min,timerLabel:o.infuse.timerLabel||o.infuse.label});
  if(o.afterInfuse)s.push(...o.afterInfuse);
  s.push({t:'Whisk the yolks',x:o.whisk||'In a separate bowl, whisk {yolks} egg yolks with {sugar} granulated sugar and {salt} fine sea salt until smooth.'});
  s.push({t:'Temper the yolks',x:'Slowly ladle about a cup of the warm dairy into the yolks while whisking constantly. Repeat once more, then pour the tempered yolks back into the saucepan.'});
  s.push({t:'Cook the custard',x:'Stir continuously over gentle heat until the custard reaches 170–175°F and lightly coats the spatula. Do not let it boil.',temp:'170–175',warn:'Confirm with an instant-read thermometer — never judge an egg custard by timer alone.'});
  s.push({t:o.strainT||'Strain',x:o.strain||'Pour the custard through a fine-mesh sieve into a clean, heatproof bowl.'});
  if(o.mid)s.push(...o.mid);
  return s.concat(tail(o)).map(x=>x.min&&!x.timer?{...x,timer:x.min,timerLabel:x.label}:x);
}
const STD=[['cream',400,'g','heavy cream'],['milk',300,'g','whole milk']];
const BASE=(c,m,s,y)=>[['cream',c,'g','heavy cream'],['milk',m,'g','whole milk'],['sugar',s,'g','granulated sugar']].concat(y?[['yolks',y,'g','egg yolks']]:[]).concat([['salt',1,'g','fine sea salt']]);
const EGGLESS_NOTE='This formulation is intentionally egg-free.';

const RECIPES=[
{id:'vanilla',n:1,title:'Madagascar Vanilla Bean',coll:'classics',accent:'#F3E3BF',designation:'The Inaugural Batch · Batch No. 001',
 desc:'An extraordinary expression of simplicity. A silky French-style custard infused with genuine Madagascar Bourbon vanilla.',
 base:'French-style custard',allergens:['Milk','Eggs'],extra:['knife'],
 groups:[G('Custard base',BASE(400,300,140,90)),G('Vanilla',[['bean',1.5,'ct','Madagascar Bourbon vanilla beans']])],
 steps:custard({pre:[{t:'Prepare the vanilla',x:'Split {bean} vanilla beans lengthwise and scrape out the seeds with the back of a knife. Keep the pods — they go in too.'}],
  warm:'Combine {cream} heavy cream, {milk} whole milk, and the vanilla seeds and pods in a medium saucepan. Heat gently until steaming, about 150–160°F.',
  infuse:{t:'Infuse the vanilla',x:'Take the pan off the heat, cover, and let the vanilla infuse for 20 minutes. Rewarm gently to 150–160°F before tempering.',timer:20,timerLabel:'Vanilla infusion'},
  strain:'Remove the vanilla pods, then strain the custard through a fine-mesh sieve. The tiny black seeds will pass through — that’s the point.'}),
 notes:['This is the benchmark recipe for Churned. Made with pure Madagascar vanilla beans only — no extract.','Record the actual finished yield and texture — this is the batch every other flavor is measured against.','This master formulation takes priority over earlier cookbook drafts.'],
 serve:['A classic scoop in a chilled ramekin','Affogato with a double espresso poured over at the table','The base for any sundae']},

{id:'chocolate',n:2,title:'Dark Chocolate',coll:'classics',accent:'#6B4433',
 desc:'Deep, rich cocoa with an exceptionally smooth chocolate finish.',base:'Chocolate custard',allergens:['Milk','Eggs'],allergenNote:'Check chocolate packaging for additional allergens.',
 groups:[G('Custard base',BASE(350,350,145,72)),G('Chocolate',[['cocoa',35,'g','Dutch-process cocoa powder'],['choc',90,'g','70% dark chocolate, chopped']])],
 steps:custard({pre:[{t:'Bloom the cocoa',x:'In a medium saucepan, whisk {cocoa} Dutch-process cocoa into {milk} whole milk until completely smooth.'}],
  warm:'Add {cream} heavy cream to the cocoa milk and warm gently to 150–160°F.',
  strain:'Put {choc} chopped dark chocolate in a heatproof bowl and strain the hot custard over it.',
  mid:[{t:'Melt in the chocolate',x:'Let the chocolate soften for about one minute, then whisk until glossy and completely smooth.',timer:1,timerLabel:'Chocolate softening'}]}),
 notes:['Use high-quality chocolate that melts smoothly. Premium couverture is encouraged.'],
 serve:['Shaved chocolate and a pinch of flaky salt','Between two warm cookies']},

{id:'strawberry',n:3,title:'Strawberries & Cream',coll:'classics',accent:'#F3B5C8',
 desc:'Bright strawberry flavor with a natural, beautiful rosy color.',base:'Eggless fruit cream',allergens:['Milk'],eggless:true,extra:['blender'],
 groups:[G('Ice cream base',BASE(380,220,115,0)),G('Strawberry reduction',[['berries',300,'g','strawberries, hulled'],['fsugar',45,'g','granulated sugar'],['lemon',10,'g','lemon juice']])],
 steps:[{t:'Reduce the strawberries',x:'Simmer {berries} strawberries with {fsugar} sugar, crushing and stirring, until about {w:200} remains. Weigh the pan (tared beforehand) to check.',timer:15,timerLabel:'Strawberry reduction'},
  {t:'Purée',x:'Cool slightly, then blend with {lemon} lemon juice until smooth.'},
  {t:'Dissolve the sugar',x:'Warm {milk} whole milk with {sugar} granulated sugar and {salt} fine sea salt to 120–140°F, stirring until dissolved.',temp:'120–140'},
  {t:'Combine',x:'Let the milk cool, then blend it with the strawberry purée. Gently whisk in {cream} heavy cream.'}].concat(tail({ageText:'Cover and refrigerate for at least 4 hours.'})),
 notes:['Reducing the strawberries controls excess water and gives a creamier texture.','Frozen strawberries work well when fresh berries are out of season.',EGGLESS_NOTE],
 serve:['Fresh sliced strawberries on top','With shortcake biscuits and whipped cream']},

{id:'mint',n:4,title:'Mint Chocolate Chip',coll:'classics',accent:'#C9E4D5',
 desc:'Cool peppermint with delicate shards of dark chocolate.',base:'French-style custard',allergens:['Milk','Eggs'],
 groups:[G('Custard base',BASE(400,300,145,72)),G('Flavoring',[['mint',0.5,'tsp','pure peppermint extract, to start']]),G('Chocolate inclusion',[['choc',85,'g','dark chocolate, finely chopped']])],
 steps:custard({preChurn:'Stir {mint} peppermint extract into the cold base. Taste and adjust by the drop if needed.',churn:'Add {choc} chopped dark chocolate during the final minute, or fold it in while packing.'}),
 notes:['Natural color is preferred — no green food coloring required.','Use food-grade peppermint extract, never aromatherapy oils.'],
 serve:['Over a warm brownie','Sandwiched between chocolate wafers']},

{id:'cookies',n:5,title:'Cookies & Cream',coll:'classics',accent:'#E9E1D6',
 desc:'Sweet vanilla custard loaded with generous pieces of chocolate sandwich cookie.',base:'French-style custard',allergens:['Milk','Eggs','Wheat'],allergenNote:'Check cookie packaging for other allergens.',
 groups:[G('Custard base',BASE(400,300,130,72).concat([['van',2,'tsp','vanilla extract']])),G('Mix-ins',[['cookies',120,'g','chocolate sandwich cookies']])],
 steps:custard({mid:[{t:'Add vanilla',x:'Off the heat, stir in {van} vanilla extract.'}],age:'Meanwhile, break {cookies} chocolate sandwich cookies into bite-sized pieces and chill them separately.',churn:'Add half the cookies during the final minute.',pack:'Fold the remaining cookies in as you pack it into a chilled container.'}),
 notes:['Chilling the cookies keeps them from turning soggy in the churn.'],
 serve:['A cold glass of milk on the side','Blended into a milkshake']},

{id:'pistachio',n:6,title:'Sicilian Pistachio',coll:'european',accent:'#C5D6AB',
 desc:'Roasted pistachios, rich dairy, and a naturally muted green color.',base:'Nut custard',allergens:['Milk','Eggs','Pistachios'],extra:['blender'],
 groups:[G('Custard base',BASE(340,350,145,72)),G('Pistachio',[['paste',100,'g','unsweetened pure pistachio paste'],['nuts',25,'g','roasted pistachios, chopped']])],
 steps:custard({mid:[{t:'Blend in the pistachio',x:'While the custard is still warm, blend in {paste} pistachio paste until completely smooth.'}],age:'Chill {nuts} chopped pistachios separately.',churn:'Fold in the chopped pistachios at the end.'}),
 notes:['Use 100% unsweetened pistachio paste — not sweetened pistachio cream.'],
 serve:['With a shortbread biscuit','A drizzle of good olive oil and flaky salt']},

{id:'hazelnut',n:7,title:'Piedmont Hazelnut',coll:'european',accent:'#B08A63',
 desc:'Deep roasted hazelnut in the Italian gelateria tradition.',base:'Nut custard',allergens:['Milk','Eggs','Hazelnuts'],extra:['blender'],
 groups:[G('Custard base',BASE(340,350,145,72)),G('Hazelnut',[['paste',100,'g','unsweetened roasted hazelnut paste'],['van',1,'tsp','vanilla extract']])],
 steps:custard({mid:[{t:'Blend in the hazelnut',x:'While the custard is warm, blend in {paste} hazelnut paste until smooth, then stir in {van} vanilla extract.'}]}),
 notes:['Premium roasted hazelnut paste creates a deep, authentic Italian-inspired flavor.'],
 serve:['Affogato-style with espresso','Topped with toasted chopped hazelnuts']},

{id:'espresso',n:8,title:'Espresso & Cream',coll:'european',accent:'#765446',
 desc:'Freshly cracked coffee beans steeped into a silky custard.',base:'French-style custard',allergens:['Milk','Eggs'],caffeine:true,
 groups:[G('Custard base',BASE(400,300,150,72).concat([['topup',0,'asneeded','whole milk, extra for topping up']])),G('Coffee',[['beans',45,'g','coffee beans, coarsely cracked'],['van',1,'tsp','vanilla extract']])],
 steps:custard({infuse:{t:'Infuse the coffee',x:'Add {beans} cracked coffee beans. Take the pan off the heat, cover, and infuse for 20 minutes.',timer:20,timerLabel:'Coffee infusion'},
  afterInfuse:[{t:'Strain and top up',x:'Strain out the beans, pressing gently. Weigh the dairy and top it up to {w:700} with extra milk. Rewarm to 150–160°F.',temp:'150–160'}],
  mid:[{t:'Add vanilla',x:'Stir in {van} vanilla extract.'}]}),
 notes:['Use freshly roasted espresso beans. Decaffeinated beans work too.','Contains caffeine when made with regular coffee.'],
 serve:['With a shot of espresso poured over','Alongside biscotti']},

{id:'caramel',n:9,title:'Salted Caramel',coll:'european',accent:'#C58E50',
 desc:'Deep amber caramel balanced with sea salt in a rich custard.',base:'Caramel custard',allergens:['Milk','Eggs'],extra:['deep'],
 groups:[G('Caramel',[['csugar',120,'g','granulated sugar'],['water',30,'g','water']]),G('Custard base',STD.concat([['sugar',45,'g','granulated sugar'],['yolks',72,'g','egg yolks'],['salt',1,'g','fine sea salt']])),G('Finishing',[['van',1,'tsp','vanilla extract'],['xsalt',1.5,'g','additional sea salt, to taste (1–2 g)']])],
 steps:custard({pre:[{t:'Warm the cream',x:'Warm {cream} heavy cream to 150–160°F and keep it nearby.',temp:'150–160'},
   {t:'Cook the caramel',x:'In a deep saucepan, cook {csugar} sugar with {water} water until deep amber, about 340–350°F.',temp:'340–350',warn:'Hot caramel causes severe burns. Never touch or taste it.'},
   {t:'Add the cream',x:'Remove from the heat. Very gradually stream in the warm cream while whisking — it will bubble up violently.',warn:'Keep hands and face clear of the steam.'}],
  warmT:'Add the milk',warm:'Whisk in {milk} whole milk and {salt} fine sea salt. Rewarm gently to 150–160°F.',
  whisk:'In a separate bowl, whisk {yolks} egg yolks with the remaining {sugar} granulated sugar.',
  mid:[{t:'Add vanilla',x:'Stir in {van} vanilla extract.'}],age:'Before churning, taste the cold base and adjust with up to {xsalt} additional sea salt.'}),
 notes:['The darker the caramel, the deeper the flavor — but pull it before it smokes.'],
 serve:['A pinch of flaky salt on top','With warm apple crisp']},

{id:'stracciatella',n:10,title:'Chocolate Hazelnut Stracciatella',coll:'european',accent:'#8A6247',
 desc:'Hazelnut custard laced with delicate shards of dark chocolate.',base:'Nut custard',allergens:['Milk','Eggs','Hazelnuts','Coconut'],extra:['blender'],
 groups:[G('Custard base',BASE(350,340,145,72).concat([['paste',80,'g','unsweetened hazelnut paste']])),G('Chocolate stracciatella',[['choc',70,'g','dark chocolate'],['oil',8,'g','coconut oil']])],
 steps:custard({mid:[{t:'Blend in the hazelnut',x:'Blend {paste} hazelnut paste into the warm custard until smooth.'}],
  beforeChurn:[{t:'Melt the chocolate',x:'Gently melt {choc} dark chocolate with {oil} coconut oil to 105–115°F, then let it cool to about 90–95°F while still fluid.',temp:'105–115'}],
  churn:'During the final minute, drizzle the chocolate in a thin stream into the machine, or fold it in carefully by hand.'}),
 notes:['A thin stream creates delicate chocolate shards.'],
 serve:['In a waffle cone','With a few toasted hazelnuts']},

{id:'cherry',n:11,title:'Black Cherry Chocolate Chunk',coll:'orchard',accent:'#8E2C48',
 desc:'Reduced dark cherries and chunks of dark chocolate in a sweet cream base.',base:'Eggless fruit cream',allergens:['Milk'],allergenNote:'Check chocolate packaging.',eggless:true,extra:['blender'],
 groups:[G('Ice cream base',BASE(380,230,120,0)),G('Cherry reduction',[['cherries',250,'g','dark cherries, pitted'],['csugar',35,'g','granulated sugar'],['lemon',8,'g','lemon juice']]),G('Chocolate inclusion',[['choc',60,'g','dark chocolate, chopped']])],
 steps:[{t:'Reduce the cherries',x:'Simmer {cherries} cherries with {csugar} sugar and {lemon} lemon juice until about {w:180} remains.',timer:15,timerLabel:'Cherry reduction'},
  {t:'Cool and chop',x:'Cool the cherries and chop them roughly.'},
  {t:'Dissolve the sugar',x:'Warm {milk} whole milk with {sugar} granulated sugar and {salt} fine sea salt, stirring until dissolved.'},
  {t:'Combine',x:'Let it cool, then blend with half of the cherries. Whisk in {cream} heavy cream. Keep the remaining cherries chilled.'}].concat(tail({churn:'At the end, fold in the remaining cherries and {choc} chopped dark chocolate.'})),
 notes:[EGGLESS_NOTE],serve:['With a drizzle of dark chocolate sauce']},

{id:'raspberry',n:12,title:'Raspberry Ripple',coll:'orchard',accent:'#C9607C',
 desc:'Vanilla custard with distinct ribbons of bright raspberry.',base:'French-style custard',allergens:['Milk','Eggs'],
 groups:[G('Vanilla custard',BASE(400,300,135,72).concat([['van',2,'tsp','vanilla extract']])),G('Raspberry ripple',[['rasp',200,'g','raspberries'],['rsugar',45,'g','granulated sugar'],['rlemon',5,'g','lemon juice']])],
 steps:custard({pre:[{t:'Make the ripple',x:'Simmer {rasp} raspberries with {rsugar} sugar and {rlemon} lemon juice until about {w:130} remains (strain out the seeds if you like). Cool and refrigerate separately.',timer:10,timerLabel:'Raspberry reduction'}],
  mid:[{t:'Add vanilla',x:'Stir in {van} vanilla extract.'}],pack:'In a chilled container, alternate layers of ice cream and raspberry sauce. Swirl only once or twice.'}),
 notes:['Keep distinct ribbons — don’t mix the ripple all the way in.'],serve:['Fresh raspberries and a sprig of mint']},

{id:'blueberry',n:13,title:'Blueberry Cheesecake',coll:'orchard',accent:'#929BC6',
 desc:'Tangy cream cheese base with a blueberry swirl and graham cracker pieces.',base:'Eggless cheesecake cream',allergens:['Milk','Wheat'],eggless:true,extra:['blender'],
 groups:[G('Cheesecake base',BASE(330,270,135,0).concat([['cc',150,'g','full-fat cream cheese, softened'],['van',1,'tsp','vanilla extract'],['lemon',15,'g','lemon juice']])),G('Blueberry swirl',[['blue',180,'g','blueberries'],['bsugar',35,'g','granulated sugar']]),G('Crunch',[['graham',45,'g','graham cracker pieces']])],
 steps:[{t:'Make the blueberry swirl',x:'Reduce {blue} blueberries with {bsugar} sugar until about {w:125} remains. Cool separately.',timer:10,timerLabel:'Blueberry reduction'},
  {t:'Dissolve the sugar',x:'Warm {milk} whole milk with {sugar} granulated sugar and {salt} fine sea salt until dissolved.'},
  {t:'Blend the cheesecake base',x:'Blend the warm milk with {cc} softened cream cheese until smooth, then whisk in {cream} heavy cream.'}].concat(tail({afterCool:[{t:'Add vanilla and lemon',x:'Stir {van} vanilla extract and {lemon} lemon juice into the cold base.'}],pack:'In a chilled container, layer the ice cream with the blueberry sauce and {graham} graham cracker pieces.'})),
 notes:['For the crispest texture, save some graham crackers to add at serving.',EGGLESS_NOTE],serve:['Extra graham crumbs on top']},

{id:'lemon',n:14,title:'Lemon Cream',coll:'orchard',accent:'#F4E6A5',
 desc:'Fresh lemon zest and juice in a bright, silky cream.',base:'Eggless citrus cream',allergens:['Milk'],eggless:true,extra:['microplane'],
 groups:[G('Ice cream base',BASE(430,240,165,0).concat([['zest',2,'ct','lemons, zest finely grated'],['juice',65,'g','fresh lemon juice']]))],
 steps:[{t:'Rub the zest into the sugar',x:'Finely grate the zest of {zest} lemons and rub it into {sugar} granulated sugar with your fingertips until fragrant.'},
  {t:'Dissolve',x:'Warm {milk} whole milk with the zest-sugar and {salt} fine sea salt, stirring until dissolved.'},
  {t:'Add the cream',x:'Remove from the heat and stir in {cream} heavy cream. Strain if you prefer a smooth base.'}].concat(tail({preChurn:'Gradually whisk {juice} fresh lemon juice into the fully chilled base, then churn immediately.'})),
 notes:['Adding the acidic juice to the cold base reduces the chance of curdling.',EGGLESS_NOTE],serve:['With fresh blueberries','Alongside shortbread']},

{id:'peach',n:15,title:'Peaches & Vanilla',coll:'orchard',accent:'#F2C3A2',
 desc:'Ripe reduced peaches folded into a vanilla sweet cream.',base:'Eggless fruit cream',allergens:['Milk'],eggless:true,extra:['blender'],
 groups:[G('Ice cream base',BASE(380,220,120,0).concat([['van',2,'tsp','vanilla extract']])),G('Peach reduction',[['peach',300,'g','ripe peaches, peeled and pitted'],['psugar',40,'g','granulated sugar'],['lemon',8,'g','lemon juice']]),G('Peach Melba sauce (optional)',[['rasp',250,'g','ripe raspberries',{opt:true}],['powder',150,'g','powdered sugar',{opt:true}]])],
 steps:[{t:'Reduce the peaches',x:'Cook {peach} peaches with {psugar} sugar and {lemon} lemon juice until about {w:200} remains.',timer:15,timerLabel:'Peach reduction'},
  {t:'Purée',x:'Cool and purée until smooth.'},
  {t:'Dissolve the sugar',x:'Warm {milk} whole milk with {sugar} granulated sugar and {salt} fine sea salt until dissolved, then let it cool.'},
  {t:'Combine',x:'Blend in the peach purée and {van} vanilla extract, then whisk in {cream} heavy cream.'}].concat(tail({after:[{t:'Optional Peach Melba sauce',x:'Press {rasp} raspberries through a sieve, stir in {powder} powdered sugar, and refrigerate. Spoon over the ice cream to serve.'}]})),
 notes:[EGGLESS_NOTE],serve:['Peach Melba: with the raspberry sauce above']},

{id:'pecan',n:16,title:'Brown Butter Pecan',coll:'american',accent:'#9C6B43',
 desc:'Nutty brown butter custard with toasted pecans.',base:'French-style custard',allergens:['Milk','Eggs','Pecans'],extra:['skillet','blender'],
 groups:[G('Custard base',BASE(350,340,140,72)),G('Brown butter',[['butter',35,'g','unsalted butter'],['van',2,'tsp','vanilla extract']]),G('Mix-ins',[['pecans',85,'g','pecans, chopped']])],
 steps:custard({pre:[{t:'Toast the pecans',x:'Toast {pecans} chopped pecans in a dry skillet until fragrant. Cool separately.',timer:6,timerLabel:'Toasting pecans'},
   {t:'Brown the butter',x:'Melt {butter} unsalted butter and cook, swirling, until the milk solids turn golden brown and smell nutty.',warn:'Golden, not burned — pull it the moment it smells toasty.'}],
  mid:[{t:'Blend in the brown butter',x:'Blend the brown butter, including its golden solids, and {van} vanilla extract into the warm custard.'}],churn:'Fold in the chilled pecans at the end.'}),
 notes:['The butter solids should be golden brown, not burned.'],serve:['With warm caramel sauce']},

{id:'maple',n:17,title:'Vermont Maple Walnut',coll:'american',accent:'#B9773A',
 desc:'Pure dark maple syrup and toasted walnuts.',base:'French-style custard',allergens:['Milk','Eggs','Walnuts'],
 groups:[G('Custard base',BASE(400,270,60,72).concat([['maple',125,'g','pure dark maple syrup']])),G('Mix-ins',[['walnuts',80,'g','toasted walnuts']])],
 steps:custard({warm:'Combine {cream} heavy cream, {milk} whole milk, and {maple} maple syrup in a saucepan. Warm gently to 150–160°F.',churn:'Fold in {walnuts} toasted walnuts at the end.'}),
 notes:['Maple syrup adds both sweetness and water — don’t swap the remaining sugar for more syrup.'],serve:['A drizzle of warm maple syrup']},

{id:'pbcup',n:18,title:'Peanut Butter Cup',coll:'american',accent:'#C79A5B',
 desc:'Peanut butter custard packed with chopped peanut butter cups.',base:'Nut custard',allergens:['Milk','Eggs','Peanuts'],allergenNote:'Check candy packaging.',extra:['blender'],
 groups:[G('Custard base',BASE(340,350,135,72).concat([['pb',100,'g','unsweetened smooth peanut butter']])),G('Mix-ins',[['cups',100,'g','peanut butter cups, chopped']])],
 steps:custard({mid:[{t:'Blend in the peanut butter',x:'Blend {pb} peanut butter into the warm custard until smooth.'}],age:'Chill {cups} chopped peanut butter cups separately.',churn:'Fold in the peanut butter cups at the end.'}),
 notes:[],serve:['With hot fudge']},

{id:'coconut',n:19,title:'Toasted Coconut',coll:'american',accent:'#F1E8D6',
 desc:'Golden toasted coconut in a creamy coconut-milk base.',base:'Eggless coconut cream',allergens:['Milk','Coconut'],eggless:true,extra:['skillet','blender'],
 groups:[G('Ice cream base',[['cream',340,'g','heavy cream'],['milk',200,'g','whole milk'],['cmilk',200,'g','unsweetened full-fat coconut milk'],['sugar',150,'g','granulated sugar'],['salt',1,'g','fine sea salt'],['van',1,'tsp','vanilla extract']]),G('Toasted coconut',[['shred',55,'g','unsweetened shredded coconut']])],
 steps:[{t:'Toast the coconut',x:'Toast {shred} shredded coconut in a dry skillet, stirring, until golden. Cool.',timer:5,timerLabel:'Toasting coconut'},
  {t:'Dissolve the sugar',x:'Warm {milk} whole milk, {cmilk} coconut milk, {sugar} granulated sugar, and {salt} fine sea salt, stirring until dissolved.'},
  {t:'Flavor the base',x:'Optional: blend {w:25} of the toasted coconut into the base. Whisk in {cream} heavy cream and {van} vanilla extract.'}].concat(tail({churn:'Fold in the remaining toasted coconut.'})),
 notes:['Use canned full-fat coconut milk, not a thin coconut beverage.',EGGLESS_NOTE],serve:['With grilled pineapple']},

{id:'lavender',n:20,title:'Honey Lavender',coll:'specialties',accent:'#D8C9E7',
 desc:'A delicate lavender infusion sweetened with floral honey.',base:'French-style custard',allergens:['Milk','Eggs'],
 groups:[G('Custard base',BASE(400,300,90,72)),G('Flavoring',[['honey',75,'g','mild floral honey'],['lav',1,'tsp','dried culinary lavender']])],
 steps:custard({warm:'Combine {cream} heavy cream, {milk} whole milk, and {lav} dried lavender. Heat to 150–160°F.',
  infuse:{t:'Steep the lavender',x:'Remove from the heat and steep 5–10 minutes. Taste early — a subtle infusion is best.',timer:8,timerLabel:'Lavender infusion'},
  afterInfuse:[{t:'Strain and rewarm',x:'Strain out the lavender and rewarm the dairy to 150–160°F.',temp:'150–160'}],
  mid:[{t:'Add the honey',x:'Off the heat, stir in {honey} honey.'}]}),
 notes:['Use food-grade culinary lavender only.','A subtle infusion is preferred.'],serve:['With lemon shortbread','Fresh berries']},

{id:'orange',n:21,title:'Orange & Vanilla Bean',coll:'specialties',accent:'#F6C28B',designation:'2026 Founding Edition exclusive',
 desc:'A sophisticated, nostalgic orange creamsicle.',base:'French-style custard',allergens:['Milk','Eggs'],extra:['microplane'],
 groups:[G('Custard base',BASE(400,300,145,72)),G('Flavoring',[['zest',2,'ct','oranges, zest finely grated'],['bean',1,'ct','Madagascar vanilla bean'],['oext',0.25,'tsp','pure orange extract',{opt:true}]])],
 steps:custard({warm:'Combine {cream} heavy cream, {milk} whole milk, the finely grated zest of {zest} oranges, and the seeds and pod of the vanilla bean ({bean}). Heat to 150–160°F.',
  infuse:{t:'Steep',x:'Cover and steep off the heat for about 15 minutes.',timer:15,timerLabel:'Orange infusion'},
  afterInfuse:[{t:'Rewarm',x:'Rewarm gently to 150–160°F.',temp:'150–160'}],
  strain:'Strain out the zest and vanilla pod.',preChurn:'Taste the cold base and add up to {oext} orange extract if you like.'}),
 notes:['Use only the colored zest — avoid the bitter white pith.','This flavor should evoke a sophisticated orange creamsicle.'],serve:['Over a slice of pound cake']},

{id:'banana',n:22,title:'Bourbon Banana Brûlée',coll:'reserve',accent:'#D9A441',status:'experimental',alcohol:true,
 desc:'Caramelized banana custard with bourbon and a crisp brûlée finish.',base:'French-style custard',allergens:['Milk','Eggs'],extra:['skillet','blender','sheet'],
 groups:[G('Custard base',[['cream',350,'g','heavy cream'],['milk',250,'g','whole milk'],['mpow',20,'g','milk powder'],['sugar',65,'g','granulated sugar'],['yolks',75,'g','egg yolks'],['salt',1.5,'g','fine salt']]),
  G('Caramelized banana',[['banana',200,'g','ripe bananas'],['bsugar',35,'g','brown sugar'],['butter',15,'g','butter'],['vanp',5,'g','vanilla paste']]),
  G('Finishing',[['bourbon',25,'g','bourbon']]),G('Brûlée topping',[['tsugar',40,'g','granulated sugar']])],
 steps:custard({pre:[{t:'Caramelize the bananas',x:'Cook {banana} sliced bananas with {butter} butter and {bsugar} brown sugar until caramelized. Purée and set aside.'}],
  warm:'Whisk {mpow} milk powder into {cream} heavy cream and {milk} whole milk. Warm gently to 150–160°F.',
  strain:'Strain the custard, then blend in the banana purée and {vanp} vanilla paste.',
  afterCool:[{t:'Add the bourbon',x:'Stir in {bourbon} bourbon, away from any heat.'}],
  after:[{t:'Make the brûlée shards',x:'On a heatproof surface well away from the bourbon, melt {tsugar} sugar to amber, pour it thinly onto parchment, cool, and break into shards. Add at serving.',warn:'Never use a torch on or near ice cream containing spirits.'}]}),
 notes:['Alcohol stays in the finished ice cream — freezing does not remove it.','Store the shards airtight so they stay crisp.'],serve:['Shards scattered over each scoop at the table']},

{id:'gilded',n:23,title:'The Gilded Oak',coll:'reserve',accent:'#A8743A',status:'concept',alcohol:true,
 desc:'An Old Fashioned–inspired artisan ice cream celebrating the warmth of bourbon, orange, cherry, and oak.',allergens:['Milk','Eggs'],
 components:['Rich vanilla custard','Woodford Reserve bourbon','Luxardo cherries','Luxardo cherry syrup','Orange zest','Orange extract','Angostura bitters','Demerara sugar'],
 conceptNote:'The complete original measurements weren’t recoverable, so this one is yours to formulate in the Laboratory.'},

{id:'keylime',n:24,title:'Divine Key Lime',coll:'reserve',accent:'#CFE3A6',status:'experimental',alcohol:true,
 desc:'A sophisticated Key lime pie–inspired custard with tequila and graham crumble.',base:'French-style custard',allergens:['Milk','Eggs','Wheat'],extra:['sheet','microplane'],
 groups:[G('Custard base',[['cream',350,'g','heavy cream'],['milk',260,'g','whole milk'],['sugar',120,'g','granulated sugar'],['yolks',75,'g','egg yolks'],['mpow',25,'g','milk powder'],['salt',1,'g','fine salt']]),
  G('Key lime',[['juice',55,'g','Key lime juice'],['zest',4,'g','lime zest'],['van',2,'g','vanilla extract'],['teq',20,'g','tequila']]),
  G('Graham crumble',[['graham',70,'g','graham crackers, crushed'],['cbutter',25,'g','butter, melted'],['cbsugar',10,'g','brown sugar'],['csalt',0.5,'g','fine salt']])],
 steps:custard({pre:[{t:'Bake the crumble',x:'Combine {graham} graham crackers, {cbutter} melted butter, {cbsugar} brown sugar, and {csalt} salt. Bake at 325°F until toasted. Cool completely.',temp:'325',timer:10,timerLabel:'Crumble baking'}],
  warm:'Whisk {mpow} milk powder and {zest} lime zest into {cream} heavy cream and {milk} whole milk. Warm gently to 150–160°F.',
  afterCool:[{t:'Add lime and tequila',x:'Gradually whisk in {juice} Key lime juice and {van} vanilla. Stir in {teq} tequila, away from any heat.'}],
  pack:'Layer with graham crumble in a chilled container, or save the crumble for serving.'}),
 notes:['Alcohol stays in the finished ice cream — freezing does not remove it.'],serve:['Crumble and a thin lime wheel on top']},

{id:'scarlet',n:25,title:'Scarlet',alt:['Strawberry Daiquiri'],coll:'reserve',accent:'#D2384F',status:'experimental',alcohol:true,
 desc:'A strawberry daiquiri–inspired ice cream with concentrated strawberries, bright lime, creamy custard, and white rum.',base:'French-style custard',allergens:['Milk','Eggs'],extra:['blender','microplane'],
 groups:[G('Strawberry',[['berries',350,'g','strawberries'],['fsugar',35,'g','granulated sugar']]),
  G('Custard base',[['cream',260,'g','heavy cream'],['milk',230,'g','whole milk'],['sugar',85,'g','granulated sugar'],['dext',35,'g','dextrose'],['mpow',25,'g','milk powder'],['yolks',40,'g','egg yolks'],['salt',1,'g','fine salt']]),
  G('Finishing',[['rum',45,'mL','white rum'],['ljuice',15,'g','lime juice'],['lzest',1,'tsp','lime zest']])],
 steps:custard({pre:[{t:'Macerate the strawberries',x:'Toss {berries} strawberries with {fsugar} sugar and let them sit until juicy.',timer:30,timerLabel:'Macerating'},
   {t:'Reduce the strawberries',x:'Simmer the fruit on its own until about {w:280} remains. Purée, sieve, and cool to 40°F or below.',temp:'≤40'}],
  warm:'Whisk {mpow} milk powder into {cream} heavy cream and {milk} whole milk. Warm gently to 150–160°F.',
  whisk:'In a separate bowl, whisk {yolks} egg yolks with {sugar} granulated sugar, {dext} dextrose, and {salt} salt.',
  afterCool:[{t:'Finish the base',x:'Blend in the chilled strawberry purée, {ljuice} lime juice, and {lzest} lime zest. Stir in {rum} white rum, away from any heat.'}],
  ageText:'Cover and refrigerate for 6–12 hours.',ageMin:360}),
 notes:['Alcohol stays in the finished ice cream — freezing does not remove it.','Formerly developed under another working name; Scarlet is its official title.'],serve:['In a chilled coupe with a lime twist']},

{id:'gingerbread',n:26,title:'Christmas Gingerbread',coll:'seasonal',accent:'#A86B3C',status:'seasonal',
 desc:'A warm, nostalgic Christmas ice cream inspired by traditional gingerbread.',base:'Spiced custard',allergens:['Milk','Eggs'],
 groups:[G('Custard base',[['cream',400,'g','heavy cream'],['milk',300,'g','whole milk'],['sugar',120,'g','granulated sugar'],['yolks',72,'g','egg yolks'],['salt',1,'g','fine sea salt']]),
  G('Gingerbread spice',[['ginger',3,'g','ground ginger'],['cinn',2,'g','ground cinnamon'],['cloves',0.3,'g','ground cloves'],['molasses',35,'g','unsulfured molasses'],['van',5,'g','vanilla extract']])],
 steps:custard({warm:'Combine {cream} heavy cream, {milk} whole milk, {ginger} ground ginger, {cinn} cinnamon, and {cloves} ground cloves. Warm gently to 150–160°F.',
  mid:[{t:'Add molasses and vanilla',x:'Stir in {molasses} molasses and {van} vanilla extract.'}]}),
 notes:['Deliberately made without nutmeg.','Christmas morning in a scoop — the flavor this whole creamery was born around.'],serve:['Between two gingersnaps','With a mug of hot cocoa']},

{id:'polynesian',n:null,title:'Polynesian Reserve',coll:'reserve',accent:'#E8A86A',status:'concept',alcohol:true,
 desc:'Inspired by the Mai Tai and sophisticated tropical flavors.',allergens:['Milk','Almonds'],
 components:['Aged dark rum','Orgeat','Curaçao','Lime','Toasted almonds','Citrus curd'],
 conceptNote:'A development concept. Contains alcohol and almonds — note both when you formulate it.'},

{id:'midnight',n:null,title:'Midnight Mint',coll:'reserve',accent:'#2F5446',status:'experimental',
 desc:'Our elevated take on mint chocolate chip. Fresh peppermint-infused French custard with two varieties of dark chocolate and delicate, melt-in-your-mouth stracciatella shards.',
 base:'French-style custard',allergens:['Milk','Eggs'],allergenNote:'Check the chocolate’s label for soy and nuts.',
 groups:[G('Fresh peppermint custard',[['cream',400,'g','heavy cream'],['milk',340,'g','whole milk'],['sugar',125,'g','cane sugar'],['dext',25,'g','dextrose'],['mpow',25,'g','skim milk powder'],['yolks',70,'g','egg yolks'],['leaves',30,'g','fresh peppermint leaves, washed'],['van',5,'g','vanilla extract'],['salt',1,'g','fine salt'],['mint',0.125,'tsp','pure peppermint extract',{opt:true}]]),
  G('Double dark chocolate stracciatella',[['dark',80,'g','70% dark chocolate'],['semi',30,'g','55% dark chocolate'],['cbut',8,'g','cocoa butter']])],
 steps:[
  {t:'Warm the dairy',x:'Heat {cream} heavy cream and {milk} whole milk in a medium saucepan to 160°F.',temp:'160'},
  {t:'Infuse the mint',x:'Add {leaves} washed peppermint leaves, take the pan off the heat, and cover it. Begin tasting after 5 minutes. Strain it as soon as it’s pleasantly minty. Oversteeping can bring out grassy flavors.',timer:5,timerLabel:'First taste'},
  {t:'Whisk in the milk powder',x:'Whisk {mpow} skim milk powder, {dext} dextrose, and {salt} fine salt into the infused dairy, then reheat it.'},
  {t:'Whisk the yolks',x:'In a separate bowl, whisk {yolks} egg yolks with {sugar} cane sugar.'},
  {t:'Temper the yolks',x:'Slowly ladle about a cup of the warm dairy into the yolks while whisking constantly. Repeat once more, then pour the tempered yolks back into the saucepan.'},
  {t:'Cook the custard',x:'Stir continuously over gentle heat until the custard reaches 170–175°F and lightly coats the spatula. Do not let it boil.',temp:'170–175',warn:'Confirm with an instant-read thermometer — never judge an egg custard by timer alone.'},
  {t:'Strain',x:'Strain the custard into a clean, heatproof bowl and stir in {van} vanilla extract.'},
  {t:'Cool quickly',x:COOL,temp:'≤40'},
  {t:'Age the base',x:'Cover and refrigerate for 8–12 hours. Taste the cold custard, and add up to {mint} peppermint extract only if it needs it.',timer:480,timerLabel:'Aging the base'},
  {t:'Prepare the chocolate',x:'Gently melt {dark} 70% dark chocolate and {semi} 55% dark chocolate with {cbut} cocoa butter. Let it cool to 90–95°F, keeping it fluid.'},
  {t:'Churn',x:'Churn in your prepared ice cream maker until it reaches soft-serve consistency — usually 20–30 minutes, but texture and your machine’s instructions come first. Never fill past the max fill line; divide the base into batches if needed. During the final minute, drizzle the melted chocolate in an extremely thin stream to create delicate shards.',timer:25,timerLabel:'Churning'},
  {t:'Harden',x:'Transfer to a freezer-safe container and freeze for at least 4 hours, until firm.',timer:240,timerLabel:'Hardening'}],
 notes:['This one is still in development and hasn’t been tested in the kitchen yet. Write down how your batch goes.','It’s a slightly larger batch than the others, so watch your machine’s max fill line and churn it in two rounds if you need to.','The cocoa butter keeps the chocolate thin, so it sets into crisp flakes that melt on your tongue.','No green coloring. Real mint custard is pale, and that’s how you know.'],
 serve:['In a baby blue ramekin, with a small sprig of fresh mint, a curled shaving of dark chocolate and a single Filthy Black Cherry','With a gold spoon, of course']}
];

const COLLECTIONS={
 classics:{name:'The Classics',blurb:'Timeless flavors, made the right way.'},
 european:{name:'From the European Creamery',blurb:'Inspired by the gelaterias of Italy and the pâtisseries of France.'},
 orchard:{name:'The Fruit Orchard',blurb:'Ripe fruit, concentrated and kept bright.'},
 american:{name:'American Favorites',blurb:'Nostalgic, generous, and deeply comforting.'},
 specialties:{name:'Creamery Specialties',blurb:'Delicate infusions and Founding Edition exclusives.'},
 reserve:{name:'Signature Reserve',blurb:'Sophisticated flavors. Unforgettable indulgence.'},
 seasonal:{name:'Seasonal Collection',blurb:'For the most wonderful time of the year.'}
};
const STATUS={founding:'Founding formulation',experimental:'Experimental formulation',concept:'Development concept',seasonal:'Seasonal experimental formulation',personal:'Personal recipe',draft:'Draft',ready:'Ready to make'};
const EQUIP={base:['Ice cream maker','Digital kitchen scale','Instant-read thermometer','Medium saucepan','Whisk','Silicone spatula','Mixing bowls','Fine-mesh sieve','Ice-water bath','Freezer-safe container'],
 blender:'Immersion or countertop blender',deep:'Deep heavy saucepan',skillet:'Skillet',microplane:'Microplane or fine grater',sheet:'Baking sheet and parchment',knife:'Small sharp knife'};
