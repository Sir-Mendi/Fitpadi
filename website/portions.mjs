export const sources={
 density:'https://www.fao.org/fileadmin/templates/food_composition/documents/density_DB_v2_0_01.pdf',
 cowpea:'https://journal.funaab.edu.ng/index.php/JNSET/article/view/1409',
 ibadan:'https://africanjournalofbiomedicalresearch.com/index.php/AJBR/article/view/640',
 egg:'https://fdc.nal.usda.gov/food-details/171287/nutrients'
};
const map={
 '01_069':[{id:'tin',label:'Level 170 mL milk tins',grams:124.1, note:'Boiled, drained polished white rice. About 124 g per level 170 mL tin, using 0.73 g/mL.',source:'density'}],
 '01_036':[{id:'tin',label:'Level 170 mL milk tins',grams:139.4,note:'Dry polished white rice. About 139 g per level 170 mL tin, using 0.82 g/mL. This is dry ingredient weight, not served cooked weight.',source:'density'}],
 '03_028':[{id:'tin',label:'Level 170 mL milk tins',grams:127.5,note:'Boiled, drained cowpeas. About 128 g per level 170 mL tin; FAO uses 0.75 g/mL for cooked cowpeas, which may differ by variety.',source:'density'}],
 '03_027':[{id:'tin',label:'Level 170 mL milk tins',grams:125,note:'Dry Ife Brown cowpea estimate: about 125 g per level 170 mL tin. Variety, moisture and packing change the weight. The nutrient entry is generic dry brown cowpea, not an Ife Brown assay.',source:'cowpea'}],
 '02_039':[{id:'garri',label:'⅔-tin measures (dry garri)',grams:64,note:'An Ibadan study measured 64 g for ⅔ of its milk tin. The study tin capacity is not verified as 170 mL. Type 1 for a ⅔-tin portion; this estimate is for dry white garri, not eba.',source:'ibadan'}],
 '02_035':[{id:'slice',label:'Small, thin boiled yam slices',grams:68/1.75,note:'About 39 g per small thin slice, using 68 g for 1¾ slices in an Ibadan study. Boiled, drained yam; actual thickness matters.',source:'ibadan'},{id:'tuber',label:'Fraction of a cooked tuber',note:'Select the fraction of the cooked, peeled yam you ate, and enter the estimated total edible cooked weight. The picture shows fractions, not a standard tuber size.',source:null}],
 '08_002':[{id:'egg',label:'Eggs by count and size',note:'USDA shelled-egg sizes are a starting estimate for plain boiled eggs. Local eggs and cooked weights can vary.',source:'egg'}],
 '08_003':[{id:'egg',label:'Eggs by count and size',note:'USDA shelled-egg sizes are a starting estimate. Fried egg weight and actual oil retained may differ. Use grams if you know the fried weight.',source:'egg'}],
 'scrambled-eggs':[{id:'egg',label:'Eggs by count and size',note:'Count estimates are scaled to the egg and cooked yield in the selected recipe. Edit the recipe if your oil or egg amounts differ.',source:'egg'}]
};
const egg={small:38,medium:44,large:50,extraLarge:56,jumbo:63};
// App starting points, not claims about standard household serving weights.
export function roughGrams(food){
 if(food.quickGrams)return food.quickGrams;
 return ({
  'Fruit and vegetables':80, 'Dairy and oils':120,
  'Seeds and seasonings':15, 'Grains and starches':150,
  'Beans, eggs, meat and fish':100, 'Dry ingredients':30,
 })[food.group]??(food.cookedGrams?150:100);
}
export function measuresFor(food){
 if(!food)return [];
 const quick=roughGrams(food);
 return [...(map[food.id]??[]),...(food.group==='Nigerian soups'?[{id:'ladle',label:'Ladles from my pot',note:'If you don’t know the pot total, we use a rough starting point of 8 ladles per batch. Enter your pot’s total if you know it.'}]:[]),...(food.group==='Nigerian soups'?[]:[{id:'rough',label:'Rough serving',grams:quick,note:'One rough serving starts at '+quick+' g of the edible food. This is an app estimate, not a standard serving or a recommendation.'}]),{id:'grams',label:'Grams (if you know)',note:'Use the edible weight for the preparation you chose.'}];
}
export function estimatePortion(food,{measure='grams',amount,eggSize='large',batchLadles,tuberGrams,fraction}={}){
 const option=measuresFor(food).find(x=>x.id===measure);
 if(!option)return null;
 if(measure==='tuber')return Number.isFinite(tuberGrams)&&tuberGrams>0&&[0.25,0.5,0.75,1].includes(fraction)?{grams:tuberGrams*fraction,label:`${{0.25:'¼',0.5:'½',0.75:'¾',1:'1'}[fraction]} cooked tuber (estimated)`}:null;
 if(!Number.isFinite(amount)||amount<=0)return null;
 if(measure==='ladle'){
  const assumed=!Number.isFinite(batchLadles), count=assumed?8:batchLadles;
  if(count<amount||!food.cookedGrams)return null;
  return {grams:food.cookedGrams*amount/count,label:assumed?`${amount} ladle(s) · rough estimate`:`${amount} of ${count} ladles (estimated)`};

 }
 if(measure==='egg'){
  if(!Object.hasOwn(egg,eggSize))return null;
  const eggInput=food.batchIngredients?.find(i=>i.food.id==='08_001')?.grams;
  const yieldRatio=food.id==='scrambled-eggs'?food.cookedGrams/eggInput:1;
  if(!(yieldRatio>0&&Number.isFinite(yieldRatio)))return null;
  return {grams:amount*egg[eggSize]*yieldRatio,label:`${amount} ${eggSize==='extraLarge'?'extra-large':eggSize} egg(s) (estimated)`};
 }
 return {grams:amount*(option.grams??1),label:measure==='grams'?'':measure==='rough'?`${amount} rough serving(s)`:`${amount} ${option.label.toLowerCase()} (estimated)`};
}
