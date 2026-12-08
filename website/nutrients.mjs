export const nutrientLabels = {energy:'Energy', protein:'Protein', carbs:'Available carbs', fat:'Fat', fibre:'Fibre', iron:'Iron', calcium:'Calcium', zinc:'Zinc', folate:'Folate', vitaminA:'Vitamin A', sodium:'Sodium'};
export const units = {energy:'kcal',protein:'g',carbs:'g',fat:'g',fibre:'g',iron:'mg',calcium:'mg',zinc:'mg',folate:'µg DFE',vitaminA:'µg RAE',sodium:'mg'};
export const nutrients = Object.keys(nutrientLabels);
export const displayNumber = new Intl.NumberFormat('en-NG', {maximumFractionDigits:1});
export const formatPositive = (v, f, smallest) => v>0&&v<smallest ? '<'+f.format(smallest) : f.format(v);
export const formatNutrient = (key, value) => Number.isFinite(value) ? formatPositive(value,displayNumber,0.1)+' '+units[key] : 'Not available';
export const isValidGrams = g => Number.isFinite(g)&&g>0;
export const refs={energy:2000,protein:50,carbs:250,fat:66.6666667,fibre:25,iron:22,calcium:1000,zinc:11,folate:400,vitaminA:800,sodium:2000};
export const referenceLabel = { energy:'Illustrative 2,000 kcal baseline', carbs:'Illustrative 50% of 2,000 kcal', fat:'WHO 30%-of-energy benchmark at 2,000 kcal', fibre:'WHO adult fibre guidance', sodium:'WHO adult recommended limit', iron:'FAO/WHO Codex reference at 10% assumed iron absorption', zinc:'FAO/WHO Codex reference at 30% assumed zinc absorption'};
export const goalNutrients = new Set(['protein','fibre','iron','calcium','zinc','folate','vitaminA']);

export function calculateMeal(portions) {
  const total={grams:0, incomplete:{}, known:{}, traces:{}, modelled:{}, invalid:0};
  for(const k of nutrients) total[k]=total.incomplete[k]=total.known[k]=total.traces[k]=total.modelled[k]=0;
  for(const {food,grams} of portions){
    if(!isValidGrams(grams)){total.invalid++;continue}
    total.grams+=grams;
    for(const k of nutrients){
      const v=food.per100g[k];
      if(food.trace?.includes(k)) total.traces[k]++;
      if(food.estimated?.includes(k)) total.modelled[k]++;
      if(Number.isFinite(v)){total[k]+=v*grams/100;total.known[k]++}
      if(!Number.isFinite(v)||food.incomplete?.[k])total.incomplete[k]++;
    }
  }
  return total;
}

export function grade(k,total,{kind='meal',history=[]}={}) {
  if(!total.grams)return {text:'No food added',percent:null};
  const known=total.known[k]>0;
  const incomplete=!!(total.invalid||total.incomplete[k]||!known);
  const percent=known&&!incomplete?total[k]/refs[k]*100:null;
  if(k==='sodium'&&known&&total[k]>=refs[k])return {text:total[k]>refs[k]?'⚠ Above the recommended limit':'⚠ At the recommended limit',percent,incomplete};
  if(incomplete)return {text:total.traces[k]?'Incomplete · trace amount present':'Incomplete data',percent:null,incomplete};
  if(kind==='day'&&goalNutrients.has(k)&&total[k]>=refs[k])return {text:'🙂 Reached the daily reference',percent};
  if(kind==='pattern'&&goalNutrients.has(k)&&history.length>=3&&history.every(day=>day.grams&&!day.invalid&&!day.incomplete[k]&&day.known[k]&&day[k]<refs[k]))return {text:'🙁 Below the reference on 3 complete logged days',percent};
  return {text:k==='sodium'?'Share of the daily limit':'Share of the daily reference',percent};
}
