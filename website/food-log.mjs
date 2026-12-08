import { calculateMeal, isValidGrams, nutrients } from './nutrients.mjs';

export const storageKey='fitpadi-check-my-meal-v1';
export const dateKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const dayTotals=day=>calculateMeal((day?.meals??[]).flat());
export const snapshotMeal=meal=>meal.map(({grams,food,origin})=>({
 grams,origin,food:{id:food.id,name:food.name,preparation:food.preparation,per100g:food.per100g,incomplete:food.incomplete,trace:food.trace,estimated:food.estimated}
}));

export function readLog(raw, catalog=[]){
 let parsed;
 try{parsed=JSON.parse(raw??'{}')}catch{return {}}
 if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return {};
 return Object.fromEntries(Object.entries(parsed).filter(([key,day])=>/^\d{4}-\d{2}-\d{2}$/.test(key)&&Array.isArray(day?.meals)).map(([key,day])=>[key,{
  complete:day.complete===true,
  meals:day.meals.filter(Array.isArray).map(meal=>meal.filter(p=>isValidGrams(p?.grams)&&p.food?.per100g&&typeof p.food.per100g==='object').map(p=>{
   if(p.food.name)return p;
   // Older saves contain nutrients but not food names. Recover only a unique exact match.
   const matches=catalog.filter(f=>nutrients.every(k=>(f.per100g[k]??null)===(p.food.per100g[k]??null)&&!!f.incomplete?.[k]===!!p.food.incomplete?.[k]&&!!f.trace?.includes(k)===!!p.food.trace?.includes(k)&&!!f.estimated?.includes(k)===!!p.food.estimated?.includes(k)));
   return matches.length===1?{...p,food:{...p.food,name:matches[0].name,preparation:matches[0].preparation,id:matches[0].id}}:p;
  })).filter(m=>m.length)
 }]).filter(([,day])=>day.meals.length));
}
