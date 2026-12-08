import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { matchingFoods } from '../website/food-search.mjs';
import { foods } from '../website/foods.mjs';
import { recipes } from '../website/recipes.mjs';

const publicFoods=[...foods.filter(f=>!f.ingredientOnly),...recipes];
test('food search matches familiar aliases and keeps preparation distinctions',()=>{
 assert.equal(matchingFoods(publicFoods,'Àgbalúmọ̀')[0].id,'05_053');
 assert.equal(matchingFoods(publicFoods,'okro soup')[0].id,'okro-soup');
 assert.equal(matchingFoods(publicFoods,'akamu')[0].id,'01_100');
 assert.equal(matchingFoods(publicFoods,'  ' ).length,100);
 assert.equal(matchingFoods(publicFoods,'boiled yam')[0].id,'02_035');
 assert.deepEqual(matchingFoods(publicFoods,'not a food name'),[]);
});
const source=new URL('../website/',import.meta.url);
test('install manifest links to the real icon files',async()=>{
 const m=JSON.parse(await readFile(new URL('manifest.webmanifest',source),'utf8'));
 assert.equal(m.display,'standalone');assert.equal(m.scope,'./');assert.equal(m.start_url,'./');
 for(const icon of m.icons){
  const img=await readFile(new URL(icon.src,source));
  const [width,height]=icon.sizes.split('x').map(Number);
  assert.equal(img.readUInt32BE(16),width);assert.equal(img.readUInt32BE(20),height);
 }
});
test('worker precaches every app file, serves offline, and skips unrelated requests',async()=>{
 const handlers={}, urls=new Map(), scope='https://example.test/fitpadi/';
 const cache={addAll:async r=>{for(const req of r)urls.set(req.url,true)},match:async url=>urls.has(url)?{cached:url}:undefined};
 const keys=['unrelated-cache','fitpadi-app:'+scope+':old'];const deleted=[];
 const self={registration:{scope},clients:{claim:async()=>{}},addEventListener:(k,v)=>handlers[k]=v};
 const caches={open:async()=>cache,keys:async()=>keys,delete:async name=>deleted.push(name)};
 runInNewContext(await readFile(new URL('sw.js',source),'utf8'),{self,caches,Request,URL,fetch:()=>{throw Error('Offline')}});
 let pending;
 handlers.install({waitUntil:p=>pending=p});await pending;
 for(const f of await readdir(source))if(f!=='sw.js')assert.ok(urls.has(scope+f),'missing '+f);
 handlers.activate({waitUntil:p=>pending=p});await pending;
 assert.deepEqual(deleted,[keys[1]]);
 const fetchApp=(url,mode='cors',method='GET')=>{
  let result;handlers.fetch({request:{url,mode,method},respondWith:p=>result=p});return result;
 };
 assert.equal((await fetchApp(scope,'navigate')).cached,scope+'index.html');
 assert.equal((await fetchApp(scope+'foods.mjs')).cached,scope+'foods.mjs');
 assert.equal(fetchApp('https://external.test/paper.pdf'),undefined);
 assert.equal(fetchApp(scope+'foods.mjs','cors','POST'),undefined);
});
