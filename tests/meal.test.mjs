import test from 'node:test';
import assert from 'node:assert/strict';
import {foods} from '../website/foods.mjs';
import {calculateMeal,grade,refs} from '../website/nutrients.mjs';
import {recipes,recipeIngredients,calculateRecipe} from '../website/recipes.mjs';
import {estimatePortion,measuresFor} from '../website/portions.mjs';
const lookup=new Map(foods.map(f=>[f.id,f]));
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-7,actual+' vs '+expected);
const yam=lookup.get('02_035'), egg=lookup.get('08_002');
test('100 visible foods including all nine editable recipes',()=>{
 assert.equal(foods.filter(f=>!f.ingredientOnly).length+recipes.length,100);
 assert.equal(recipes.length,9);
});
test('yam 80g and boiled egg 100g match unrounded regression',()=>{
 const t=calculateMeal([{food:yam,grams:80},{food:egg,grams:100}]);
 near(t.energy,259); near(t.protein,15.02); near(t.iron,2.34);
 assert.equal(t.known.vitaminA,1);
 assert.equal(t.incomplete.vitaminA,1);
 assert.equal(grade('vitaminA',t).percent,null);
 assert.equal(grade('vitaminA',t).text,'Incomplete data');
});
test('egg counts, raw and cooked tin weights, garri, and yam portions',()=>{
 assert.equal(estimatePortion(egg,{measure:'egg',amount:2,eggSize:'large'}).grams,100);
 assert.equal(estimatePortion(egg,{measure:'egg',amount:2,eggSize:'small'}).grams,76);
 near(estimatePortion(lookup.get('01_069'),{measure:'tin',amount:1}).grams,124.1);
 near(estimatePortion(lookup.get('01_036'),{measure:'tin',amount:1}).grams,139.4);
 near(estimatePortion(lookup.get('03_027'),{measure:'tin',amount:1}).grams,125);
 near(estimatePortion(lookup.get('03_028'),{measure:'tin',amount:1}).grams,127.5);
 near(estimatePortion(lookup.get('02_039'),{measure:'garri',amount:1}).grams,64);
 near(estimatePortion(yam,{measure:'slice',amount:2}).grams,2*68/1.75);
 near(estimatePortion(yam,{measure:'tuber',tuberGrams:600,fraction:.25}).grams,150);
 assert.equal(estimatePortion(yam,{measure:'tuber',fraction:.25}),null);
});
test('ladles scale batch and carry partial nutrient coverage',()=>{
 const r=recipes.find(r=>r.id==='okro-soup');
 const parts=recipeIngredients(r,lookup);const n=calculateRecipe(parts,r.cookedGrams);
 const soup={...r,per100g:n.per100g,incomplete:n.batch.incomplete};
 assert.ok(measuresFor(soup).find(m=>m.id==='ladle'));
 const p=estimatePortion(soup,{measure:'ladle',amount:1,batchLadles:8});
 near(p.grams,125);
 const t=calculateMeal([{food:soup,grams:p.grams}]);
 near(t.energy,n.batch.energy/8);near(t.protein,n.batch.protein/8);
 assert.ok(t.incomplete.zinc>0);
 assert.equal(estimatePortion(soup,{measure:'ladle',amount:9,batchLadles:8}),null);
 near(estimatePortion(soup,{measure:'ladle',amount:1}).grams,125);
 const updated=calculateRecipe(parts.map(i=>({...i,grams:i.food.id==='11_004'?i.grams+10:i.grams})),1000);
 assert.ok(updated.batch.fat>n.batch.fat);
});
test('one meal is progress, and patterns and limit cues have separate conditions',()=>{
 const low=calculateMeal([{food:egg,grams:50}]);
 const high=calculateMeal([{food:egg,grams:500}]);
 assert.ok(!grade('protein',high).text.includes('🙂'));
 assert.ok(grade('protein',high,{kind:'day'}).text.includes('🙂'));
 assert.ok(!grade('protein',low,{kind:'pattern',history:[low,low]}).text.includes('🙁'));
 assert.ok(grade('protein',low,{kind:'pattern',history:[low,low,low]}).text.includes('🙁'));
 const uncertain=calculateMeal([{food:{per100g:{sodium:refs.sodium+10}},grams:100},{food:{per100g:{}},grams:100}]);
 assert.ok(grade('sodium',uncertain).text.includes('⚠'));
 assert.ok(grade('sodium',uncertain).incomplete);
 const bad=calculateMeal([{food:egg,grams:-4}]);assert.equal(bad.invalid,1);assert.equal(bad.grams,0);
});

test('added foods have an original source code and rough portions use food-specific estimates',()=>{
 assert.equal(new Set(foods.map(f=>f.id)).size,foods.length);
 for(const f of foods)assert.ok(Number.isFinite(f.per100g.energy),f.name);
 const salt=lookup.get('13_015'), carrot=lookup.get('04_006');
 assert.equal(carrot.per100g.vitaminA,637);
 assert.equal(estimatePortion(salt,{measure:'rough',amount:1}).grams,1);
 assert.equal(calculateMeal([{food:salt,grams:1}]).sodium,388);
 assert.ok(measuresFor(carrot).some(x=>x.id==='grams'));
});
