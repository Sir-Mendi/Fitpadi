import { matchingFoods } from './food-search.mjs';
import { addIcons } from './icons.mjs';
import { foods } from './foods.mjs';
import { calculateMeal, displayNumber, formatNutrient, isValidGrams, nutrients, nutrientLabels, refs, referenceLabel, grade } from './nutrients.mjs';
import { calculateRecipe, recipeIngredients, recipes } from './recipes.mjs';
import { createRecipeEditor } from './recipe-editor.mjs';
import { setUpGlossary, showEggComparison } from './glossary.mjs';
import { measuresFor, estimatePortion, sources } from './portions.mjs';
import { dateKey, dayTotals, readLog, snapshotMeal, storageKey } from './food-log.mjs';
import { tips, guidanceSources } from './guide.mjs';

const $=s=>document.querySelector(s);
addIcons();
const foodById=new Map(foods.map(food=>[food.id,food]));
const recipeById=new Map(recipes.map(recipe=>[recipe.id,recipe]));
const availableFoods=[...foods.filter(food=>!food.ingredientOnly),...recipes.map(recipe=>{
 const result=calculateRecipe(recipeIngredients(recipe,foodById),recipe.cookedGrams);
 return {...recipe,per100g:result.per100g,incomplete:result.batch.incomplete,trace:nutrients.filter(k=>result.batch.traces[k])};
})];
const select=$('#food'), measure=$('#measure'), amount=$('#grams'), save=$('#save-meal'), items=$('#meal-items');
const meal=[];
let nextId=1;
const recipeEditor=createRecipeEditor(foodById,()=>updateAmount());
const pickedFood=()=>recipeById.has(select.value)?recipeEditor.current():foodById.get(select.value);
const pickOptions=()=>measuresFor(recipeById.get(select.value)??foodById.get(select.value));
const countFormat=new Intl.NumberFormat('en-NG',{maximumFractionDigits:3});
const quick=$('#quick-food'), quickResults=$('#quick-food-results'), quickCount=$('#quick-food-count');
function foodLabel(food){return food.preparation?food.name+' · '+food.preparation:food.name}
function renderFoodOptions(matching=availableFoods){
 const previous=select.value;
 const placeholder=new Option('Choose a food','',true,true);placeholder.disabled=true;
 select.replaceChildren(placeholder);
 const groups=new Map();
 for(const f of matching){
  if(!groups.has(f.group)){
   const group=document.createElement('optgroup');group.label=f.group;groups.set(f.group,group);select.append(group);
  }
  groups.get(f.group).append(new Option(foodLabel(f),f.id));
 }
 if(previous&&matching.some(f=>f.id===previous))select.value=previous;
 if(previous&&previous!==select.value)selectFood();
}
quick.addEventListener('keydown',ev=>{if(ev.key==='Enter')ev.preventDefault()});
quick.addEventListener('input',()=>{
 const q=quick.value.trim(), matching=matchingFoods(availableFoods,q);
 renderFoodOptions(matching);quickResults.replaceChildren();
 quickCount.textContent=q?(matching.length?matching.length+' '+(matching.length===1?'match':'matches')+(matching.length>5?' · all matches are in the food menu below.':'.'):'No match. Try another name or clear the search.'):'';
 if(!q)return;
 for(const f of matching.slice(0,5)){
  const button=document.createElement('button');
  button.type='button';button.className='quick-food-choice';button.textContent=foodLabel(f);
  button.addEventListener('click',()=>{
    select.value=f.id;selectFood();quick.value='';renderFoodOptions();
    quickResults.replaceChildren();quickCount.textContent=f.name+' selected.';
    measure.focus();
  });
  quickResults.append(button);
 }
});
renderFoodOptions();
setUpGlossary(availableFoods);
showEggComparison(foodById);

function currentPortion(){
 return estimatePortion(pickedFood(),{measure:measure.value,amount:amount.valueAsNumber,eggSize:$('#egg-size').value,batchLadles:$('#batch-ladles').valueAsNumber,tuberGrams:$('#tuber-weight').valueAsNumber,fraction:Number($('#tuber-fraction').value)});
}
function updateAmount(){
 const m=measure.value, option=pickOptions().find(x=>x.id===m);
 $('#egg-field').hidden=m!=='egg'; $('#ladle-field').hidden=m!=='ladle'; $('#tuber-field').hidden=m!=='tuber';
 $('#amountField').hidden=m==='tuber'; amount.disabled=m==='tuber';
 $('#amount-label').textContent=({grams:'Amount (g)',ladle:'Ladles I ate',egg:'Number of eggs',tin:'Number of tins',garri:'Number of ⅔-tin portions',slice:'Number of slices',rough:'Number of servings'})[m]??'Amount';
 $('#portion-assumption').textContent=option?.note??'';
 $('#portion-hint').hidden=!option?.note;
 const link=$('#portion-source');link.hidden=!option?.source;
 if(option?.source)link.href=sources[option.source];
 $('#tuber-highlight').setAttribute('d','M26 32H'+({0.25:49,0.5:105,0.75:161,1:218}[$('#tuber-fraction').value]??49));
 const estimate=currentPortion();
 $('#portion-estimate').textContent=estimate&&m!=='grams'?'About '+countFormat.format(Math.round(estimate.grams*10)/10)+' g.':'';
 $('#add-food').disabled=!pickedFood();
 $('#portion-error').hidden=true;
}
function selectFood(){
 const opts=pickOptions();
 measure.replaceChildren(...opts.map(x=>new Option(x.label,x.id)));
 amount.value=measure.value==='grams'?100:1;
 $('#portion-hint').open=false;
 const selected=recipeById.get(select.value)??foodById.get(select.value);
 $('#selected-preparation').textContent=selected?.preparation??'';
 $('#selected-preparation').hidden=!selected?.preparation;
 $('#batch-ladles').value='';
 recipeEditor.load(recipeById.get(select.value));
 updateAmount();
}
select.addEventListener('change',selectFood);
measure.addEventListener('change',()=>{amount.value=measure.value==='grams'?100:1;updateAmount()});
for(const id of ['#grams','#egg-size','#batch-ladles','#tuber-weight','#tuber-fraction'])$(id).addEventListener('input',updateAmount);

function explain(k,modelled){
 const title=$('#nutrient-title'), details=$('#nutrient-details'), d=$('#nutrient-dialog');
 title.textContent=nutrientLabels[k];
 const make=text=>{const p=document.createElement('p');p.textContent=text;return p};
 details.replaceChildren(...tips[k].map(make),make('Daily comparison: '+formatNutrient(k,refs[k])+' ('+(referenceLabel[k]??'FAO/WHO Codex adult labelling reference')+'). Your needs may differ.'),make(modelled?'This calculation includes values estimated in the source table.':'Food and preparation affect all estimates.'));
 if(guidanceSources[k]){const a=document.createElement('a');a.textContent='Read the health information source';a.href=guidanceSources[k];details.append(a)}
 d.showModal();
}
function renderNutrients(el,total,kind,history=[]){
 el.replaceChildren(...nutrients.map(k=>{
  const v=grade(k,total,{kind}), pattern=kind==='day'&&history.length>=3?grade(k,total,{kind:'pattern',history}):null;
  const c=document.createElement('div');c.className=kind==='meal'&&k==='energy'?'energy':'nutrient';
  const term=document.createElement('dt'), def=document.createElement('dd'), btn=document.createElement('button');
  btn.type='button';btn.className='nutrient-learn';btn.textContent=nutrientLabels[k];
  btn.setAttribute('aria-label','Learn about '+nutrientLabels[k].toLowerCase());btn.addEventListener('click',()=>explain(k,total.modelled[k]>0));
  term.append(btn);
  const num=document.createElement('span');num.className='nutrient-value';
  num.textContent=total.known[k]?formatNutrient(k,total[k]):total.grams?'Not available':'—';
  if(v.incomplete&&total.known[k])num.textContent+=' known';
  const signal=document.createElement('small');signal.className='nutrient-signal'+(v.text.startsWith('⚠')?' warning':'');
  if(kind==='day'){
   const ref=document.createElement('small');ref.className='daily-benchmark';
   ref.textContent=(k==='sodium'?'Daily limit: ':'Adult reference: ')+formatNutrient(k,refs[k]);
   def.append(num,ref);
   const progress=document.createElement('progress');progress.max=100;
   if(v.percent!==null){
    progress.value=Math.max(0,Math.min(100,v.percent));
    progress.setAttribute('aria-label',nutrientLabels[k]+': '+formatPct(v.percent)+' of '+(k==='sodium'?'daily limit':'adult reference'));
    def.append(progress);
   }
   signal.textContent=v.percent===null?(v.incomplete&&total.known[k]&&total[k]>0&&!v.text.startsWith('⚠') ? 'Known amount: '+formatPct(total[k]/refs[k]*100)+' of '+(k==='sodium'?'limit':'reference')+' · incomplete data' : v.text):formatPct(v.percent)+' of '+(k==='sodium'?'limit':'reference')+(v.text.startsWith('⚠')||v.text.startsWith('🙂')?' · '+v.text:'');
   def.append(signal);
  }else{
   signal.textContent=(v.percent===null?'':formatPct(v.percent)+' · ')+v.text;
   def.append(num,signal);
  }
  if(v.incomplete&&v.text.startsWith('⚠')){const caution=document.createElement('small');caution.className='nutrient-signal';caution.textContent='Data incomplete; known sodium alone reaches this level.';def.append(caution)}
  if(pattern?.text.startsWith('🙁')){const caution=document.createElement('small');caution.className='nutrient-signal';caution.textContent=pattern.text+'. This flags a logging pattern, not a deficiency.';def.append(caution)}
  c.append(term,def);return c;
 }));
}
function formatPct(n){return n>0&&n<1?'<1%':displayNumber.format(Math.round(n))+'%'}
function refreshTotals(msg=''){
 const total=calculateMeal(meal), n=meal.length;
 $('#item-count').textContent=n+' '+(n===1?'portion':'portions')+' added';
 items.hidden=!n; $('#clear-meal').hidden=!n; $('#empty-state').hidden=!!n;
 $('#meal-weight').textContent=countFormat.format(total.grams)+' g total';
 $('#totals-note').textContent=total.invalid?'Check the portion amounts before logging.':'Estimates are fine. If data is missing, we’ll say so.';
 save.disabled=!total.grams||!!total.invalid;
 renderNutrients($('#meal-nutrients'),total,'meal');
 if(msg)$('#status').textContent=msg+(total.grams?' Meal energy: '+formatNutrient('energy',total.energy)+'.':'');
}
function addPortion(food,grams,origin=''){
 const portion={food,grams,origin};
 meal.push(portion);
 const row=$('#meal-item-template').content.firstElementChild.cloneNode(true);
 row.querySelector('[data-food-name]').textContent=food.name;
 const prep=row.querySelector('[data-food-preparation]');prep.textContent=food.preparation;
 const amountField=row.querySelector('input'), error=row.querySelector('[data-amount-error]'), remove=row.querySelector('button');
 amountField.value=Number(grams.toFixed(5));amountField.setAttribute('aria-label','Amount in grams for '+food.name);error.id='amount-error-'+nextId++;
 remove.setAttribute('aria-label','Remove '+food.name);
 const originEl=document.createElement('small');originEl.textContent=origin;originEl.className='portion-origin';originEl.hidden=!origin;
 row.querySelector('.item-name').append(originEl);
 amountField.addEventListener('input',()=>{
  portion.grams=amountField.valueAsNumber;portion.origin='';
  const ok=isValidGrams(portion.grams);error.hidden=ok;originEl.hidden=true;
  amountField.setAttribute('aria-invalid',String(!ok));
  if(ok)amountField.removeAttribute('aria-describedby');else amountField.setAttribute('aria-describedby',error.id);
  refreshTotals();
 });
 remove.addEventListener('click',()=>{
  const next=row.nextElementSibling??row.previousElementSibling;
  meal.splice(meal.indexOf(portion),1);row.remove();refreshTotals('Removed '+food.name+'.');
  (next?.querySelector('button')??select).focus();
 });
 if(food.batchIngredients){
  const details=document.createElement('details');details.className='portion-recipe';
  const title=document.createElement('summary');title.textContent='Batch used';
  const p=document.createElement('p');
  p.textContent=countFormat.format(food.cookedGrams)+' g cooked batch from '+food.batchIngredients.filter(i=>i.grams>0).map(i=>countFormat.format(i.grams)+' g '+i.food.name.toLowerCase()).join(', ')+'.';
  details.append(title,p);row.append(details);
 }
 items.append(row);
}
function clearMeal(msg){meal.length=0;items.replaceChildren();refreshTotals(msg)}
$('#food-form').addEventListener('submit',ev=>{
 ev.preventDefault();
 const p=currentPortion(), error=$('#portion-error');
 if(!p){error.textContent=measure.value==='ladle'?'Enter a positive number of ladles. If you know the pot total, enter at least as many as you ate.':measure.value==='tuber'?'Enter a positive estimate for the whole edible cooked tuber. If you don’t know, try the slices option.':'Enter a positive portion amount.';error.hidden=false;return}
 addPortion(pickedFood(),p.grams,p.label);refreshTotals('Added '+pickedFood().name+'.');error.hidden=true;
});
$('#clear-meal').addEventListener('click',()=>{clearMeal('Meal cleared.');select.focus()});
$('#example-meal').addEventListener('click',()=>{
 addPortion(foodById.get('02_035'),80);addPortion(foodById.get('08_002'),100);
 refreshTotals('Loaded the boiled yam and egg example.');$('.totals').focus();
});

const today=()=>dateKey(new Date());
let days={};
try{days=readLog(localStorage.getItem(storageKey),availableFoods)}catch{}
function storeDays(){
 try{localStorage.setItem(storageKey,JSON.stringify(days));return true}catch{return false}
}
const formatDate=new Intl.DateTimeFormat('en-NG',{day:'numeric',month:'long',year:'numeric'});
const dateLabel=key=>key===today()?'Today':formatDate.format(new Date(key+'T12:00:00'));

function renderHistory(){
 const history=$('#history-days'), oldOpen=new Set([...history.querySelectorAll('details[open]')].map(x=>x.dataset.date));
 const newest=Object.keys(days).sort().reverse();
 const visible=newest.slice(0,historyLimit);
 $('#history-empty').hidden=!!newest.length;
 $('#clear-history').hidden=!newest.length;
 history.replaceChildren(...visible.map(key=>{
  const day=days[key], panel=document.createElement('details'), title=document.createElement('summary');
  panel.dataset.date=key;panel.open=oldOpen.has(key);
  title.textContent=dateLabel(key)+' · '+day.meals.length+(day.meals.length===1?' meal':' meals');
  panel.append(title);
  day.meals.forEach((meal,index)=>{
   const heading=document.createElement('h3'), list=document.createElement('ul');
   heading.textContent='Meal '+(index+1);
   for(const {food,grams,origin} of meal){
    const row=document.createElement('li');
    row.textContent=(food.name??'Food name not saved in the previous version')+(food.preparation?' · '+food.preparation:'')+' · '+(origin||countFormat.format(grams)+' g');
    list.append(row);
   }
   panel.append(heading,list);
  });
  return panel;
 }));
 if(newest.length>historyLimit){
  const more=document.createElement('button');more.className='button example';more.type='button';more.textContent='Show older days';
  more.addEventListener('click',()=>{historyLimit+=30;renderHistory();history.querySelectorAll('summary')[visible.length]?.focus()});
  history.append(more);
 }
}

let historyLimit=30;
function renderDay(announce=''){
 const key=today(), d=days[key], card=$('#daily-card'), total=dayTotals(d);
 card.hidden=!d?.meals?.length;
 renderHistory();
 if(card.hidden)return;
 const past=new Date();past.setDate(past.getDate()-6);
 const complete=Object.keys(days).sort().reverse().filter(k=>k<=key&&k>=dateKey(past)&&days[k].complete&&days[k].meals.length).slice(0,3).map(k=>dayTotals(days[k]));
 $('#complete-day').checked=!!d.complete;
 $('#daily-note').textContent=(announce?announce+' ':'')+d.meals.length+(d.meals.length===1?' meal logged. ':' meals logged. ')+(d.complete?'Full day logged.':'Only includes what you’ve logged so far.');
 renderNutrients($('#day-nutrients'),total,'day',complete);
}
save.addEventListener('click',()=>{
 if(!meal.length||meal.some(p=>!isValidGrams(p.grams)))return;
 const d=(days[today()]??={meals:[],complete:false});
 d.meals.push(snapshotMeal(meal));d.complete=false;
 const saved=storeDays();clearMeal(saved?'Meal logged.':'Meal added for this visit only. Browser storage is unavailable.');renderDay(saved?'':'Not saved beyond this visit.');$('#daily-title').focus();
});
$('#complete-day').addEventListener('change',e=>{if(days[today()]){days[today()].complete=e.target.checked;storeDays();renderDay()}});
$('#undo-meal').addEventListener('click',()=>{const k=today();if(!days[k])return;days[k].meals.pop();days[k].complete=false;if(!days[k].meals.length)delete days[k];storeDays();renderDay('Undid the last meal.');if($('#daily-card').hidden)select.focus()});
$('#clear-history').addEventListener('click',()=>{if(confirm('Clear all FitPadi food history saved in this browser?')){days={};storeDays();renderDay();$('#history-title').focus()}});
$('#add-food').disabled=true;
refreshTotals();renderDay();
