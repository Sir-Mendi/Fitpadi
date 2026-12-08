// Local aliases describe the same food. Similar ingredients are not substituted.
const aliases={
 '05_053':'agbalumo udara african star apple', '04_017':'okro okra',
 '04_042':'okro okra', 'okro-soup':'okra soup', '01_100':'pap ogi akamu',
 '10_022':'nono fermented milk', '06_015':'beniseed sesame', '02_024':'aya tigernuts tiger nuts',
 '04_023':'efo tete amaranth', 'moi-moi':'moin moin moimoi bean pudding',
 '02_041':'akpu cassava fufu', '05_017':'papaya pawpaw'
};
export const normaliseSearch=text=>text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();

export function matchingFoods(foods,query){
 const q=normaliseSearch(query);
 if(!q)return foods;
 const words=q.split(' ');
 const ranked=[];
 for(const food of foods){
  const name=normaliseSearch(food.name), aka=normaliseSearch(aliases[food.id]??'');
  const names=name+' '+aka;
  const label=names+' '+normaliseSearch(food.preparation??'');
  if(words.every(word=>label.includes(word))){
   ranked.push({food,score:name===q?0:name.startsWith(q)?1:names.includes(q)?2:words.every(word=>names.includes(word))?3:4});
  }
 }
 return ranked.sort((a,b)=>a.score-b.score).map(x=>x.food);
}
