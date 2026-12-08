import test from 'node:test';
import assert from 'node:assert/strict';
import {dateKey, dayTotals, readLog, snapshotMeal} from '../website/food-log.mjs';
import {foods} from '../website/foods.mjs';
import {grade} from '../website/nutrients.mjs';

const yam=foods.find(f=>f.id==='02_035'), egg=foods.find(f=>f.id==='08_002');
test('two logged meals still compare after reloading and keep food names and portions',()=>{
 const date=dateKey(new Date(2026,11,8,13));
 const list={ [date]:{ complete:false, meals:[snapshotMeal([{food:yam,grams:80,origin:'2 yam slices'}]),snapshotMeal([{food:egg,grams:100,origin:'2 large eggs'}])] } };
 const day=readLog(JSON.stringify(list),foods)[date], t=dayTotals(day);
 assert.equal(day.meals[1][0].food.name,'Egg');
 assert.equal(day.meals[0][0].origin,'2 yam slices');
 assert.equal(t.energy,259);
 assert.ok(Math.abs(grade('energy',t,{kind:'day'}).percent-12.95)<1e-9);
 assert.ok(Math.abs(grade('protein',t,{kind:'day'}).percent-30.04)<1e-9);
 assert.equal(grade('vitaminA',t,{kind:'day'}).percent,null);
});
test('older days stay visible; old matching names recover without inventing unknown names',()=>{
 const parts=snapshotMeal([{food:yam,grams:80},{food:egg,grams:100}]);
 delete parts[0].food.name;
 parts[1].food={per100g:{energy:122.999,protein:12.25}};
 const day='2025-01-01';
 const restored=readLog(JSON.stringify({[day]:{meals:[parts],complete:true}}),foods);
 assert.equal(restored[day].meals[0][0].food.name,'Yam');
 assert.equal(restored[day].meals[0][1].food.name,undefined);
 assert.ok(restored[day].complete);
 assert.deepEqual(readLog('bad'),{});
 assert.deepEqual(readLog('{"2025-01-01":{"meals":[["bad"]]}}'),{});
});
