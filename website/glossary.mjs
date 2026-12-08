import { tips, guidanceSources } from './guide.mjs';
import { roughGrams } from './portions.mjs';
import { formatNutrient, nutrientLabels, nutrients, refs } from './nutrients.mjs';

const foodTips = {
  '05_026':'Slice into plain yoghurt or eat it whole as a snack.',
  '05_053':'Enjoy the edible fruit fresh. Leave out the seeds.',
  '05_029':'Have the whole fruit with a beans meal; its vitamin C helps absorb plant iron.',
  '05_031':'Chop a few dates into unsweetened oats or yoghurt.',
  '05_035':'Serve the segments as a side rather than straining into juice.',
  '05_051':'Rinse and serve as a snack with plain yoghurt.',
  '05_010':'Eat fresh with a beans meal; guava supplies vitamin C, which helps with plant iron absorption.',
  '05_014':'Squeeze a little into beans or a vegetable salad for flavour.',
  '05_018':'Add fresh pineapple chunks to fruit salad or plain yoghurt.',
  '05_054':'Scoop the pulp into plain yoghurt after taking out the seeds.',
  '05_041':'Scatter the edible seeds over plain yoghurt or a salad.',
  '06_002':'Grate a little fresh coconut into oats or fruit.',
  '04_003':'Try quickly steaming green beans for a side. This entry is for the raw ingredient.',
  '04_005':'Use shredded cabbage in a salad or a quick stir-fry.',
  '04_006':'Add grated carrot to cabbage salad, or cook it with a little oil.',
  '04_012':'Use it in stew or grill it, remembering it can soak up oil.',
  '04_040':'Rinse and add it to a sandwich or salad.',
  '04_058':'Fold cooked spinach into stew or serve with beans.',
  '04_051':'Simmer diced pumpkin in beans or stew.',
  '04_053':'Add the leaves to soup or stew. This entry is not for fluted pumpkin (ugu).',
  '04_065':'Use in stew. Sodium varies by brand, so check the label if you want a closer estimate.',
  '10_016':'Stir a splash into pap. This is unsweetened evaporated milk, not sweetened condensed milk.',
  '10_013':'Try in oats or pap. Check the pack for fortification.',
  '10_022':'Pair with fura. Choose a pasteurised product from a reliable seller.',
  '10_026':'Check the label if you’re comparing how much added sugar different yoghurts contain.',
  '10_025':'Add whole fruit for sweetness rather than buying a sweetened version.',
  '11_011':'Try a thin spread on bread. Unsalted butter is a different choice if you’re comparing sodium.',
  '11_002':'Use a small amount for flavour. Coconut oil is high in saturated fat.',
  '11_014':'Use a little in salad dressing or for a quick sauté.',
  '11_016':'Use as a cooking oil. Check the label if yours is fortified with vitamin A.',
  '06_015':'Toast lightly and sprinkle over vegetables or pap.',
  '06_038':'Sprinkle kernels over oats or add a handful to a seed mix.',
  '02_024':'Enjoy the whole tubers as a snack. Strained tiger-nut drink has a different nutrient profile.',
  '04_015':'Add a crushed clove to stew or beans for flavour.',
  '04_082':'Grate a little fresh ginger into marinades or stew.',
  '04_083':'Add a pinch to jollof, stew or a marinade.',
  '13_022':'Use a little to season rice or stew. Blends vary.',
  '13_014':'Crack a little pepper over eggs or soup.',
  '13_008':'Taste before adding another cube or extra salt. Check the pack for sodium.',
  '13_015':'Taste the dish before adding more. Choose iodised salt when available, but use it sparingly.',

  '01_069': 'White rice provides carbohydrate. Pair it with beans or fish and vegetables to add protein and fibre.',
  '01_035': 'Brown rice retains more of the bran. Compare its fibre with white rice at the same cooked weight.',
  '01_007': 'Boiled kernels provide carbohydrate and fibre. Try them with beans or alongside a vegetable soup.',
  '01_048': 'Wholemeal bread brings more fibre than the white-bread reference. Pair it with a boiled egg for protein.',
  '01_133': 'Oats provide fibre. Add plain yoghurt or milk for protein and put in fruit if you want sweetness.',
  '01_100': 'Pap is mainly a carbohydrate food. Have it with moi moi, eggs or plain yoghurt when you want more protein.',
  '01_046': 'White bread provides carbohydrate. Add an egg and fruit to make breakfast more varied.',
  '02_039': 'Garri provides carbohydrate. Choose this entry for dry garri and use the Eba entry for the prepared swallow.',
  '02_035': 'Boiled yam provides carbohydrate and some fibre. Pair it with fish and greens or with beans.',
  '02_059': 'Ripe plantain provides carbohydrate. Boiling helps you prepare it without adding cooking oil.',
  '02_062': 'Boiled unripe plantain provides carbohydrate and fibre. Pair it with beans or fish and pepper sauce.',
  '02_084': 'Fried plantain provides carbohydrate and contains fat from the oil. Compare at the same cooked weight if choosing between cooking methods.',
  '02_082': 'Fried yam provides carbohydrate and fat. Boiled yam is a useful swap when you want less added oil.',
  '02_072': 'Orange-fleshed sweet potato provides beta-carotene. Pair it with a little fat from avocado or groundnut paste to help absorption.',
  '02_041': 'Cassava fufu is mainly a source of carbohydrate. Add the soup and any meat or fish as part of the meal.',
  '03_028': 'Cowpeas provide protein and fibre. Have them with orange or fresh peppers to help absorb plant iron.',
  '03_012': 'Bambara groundnuts supply protein and fibre. Serve the boiled beans with pepper and vegetables. Prepared okpa uses a different recipe.',
  '08_002': 'Boiled eggs supply protein and fat. Pair with pap, bread or yam. Use the weight without the shell.',
  '08_003': 'Fried eggs still supply protein. The amount of oil left on the egg affects your estimate.',
  '07_035': 'Skinless grilled chicken is a protein option with relatively little fat in this reference. Add vegetables and a starch to make a meal.',
  '07_085': 'Lean beef supplies protein and heme iron. Add any sauce separately if you want it included.',
  '09_025': 'Mackerel supplies protein and fat. Grilling gives you a way to cook the fillet without adding oil.',
  '09_108': 'Catfish supplies protein. In okro soup, the amount of edible fish in the ladle can change the protein you get.',
  '09_043': 'Tilapia supplies protein with relatively little fat in this grilled reference. Think of the part you ate, not the head and bones.',
  '09_037': 'Sardines provide protein and calcium when you eat the soft bones. Use drained weight for this entry.',
  '05_028': 'Banana provides carbohydrate and fibre. Pair it with plain yoghurt or groundnut paste for a snack with some protein.',
  '05_016': 'Oranges provide vitamin C. Eat one with a bean meal to help absorb plant iron.',
  '04_042': 'Okra contributes fibre. Use this entry for cooked pods on their own.',
  '04_017': 'Raw okra contributes fibre and thickens soup. Use its fresh pod weight when working out the ingredients in a batch.',
  '04_023': 'Green amaranth contributes fibre and naturally occurring carotenoids. A little fat in the meal helps with carotenoid absorption.',
  '04_078': 'Waterleaf adds fibre and moisture to soup. Use this entry for the leaves, or pick a soup for the prepared dish.',
  '04_038': 'Jute mallow contributes fibre and gives ewedu its texture. Choose the ewedu soup entry for the finished dish.',
  '04_021': 'Tomato adds flavour and some vitamin C. If you cook it down for stew, water loss can change the concentration per 100 g.',
  '04_018': 'Onion adds flavour and a little fibre. The peel isn’t included in this entry.',
  '04_047': 'Red bell pepper supplies vitamin C. Use some fresh alongside beans if you want to support plant iron absorption.',
  '04_046': 'Chilli adds flavour at a small serving weight. Add a little at a time and taste.',
  '05_015': 'Ripe mango provides carbohydrate, fibre and carotenoids. This entry covers the flesh you eat.',
  '05_017': 'Pawpaw contributes vitamin C and fibre. Try it alongside a bean-based meal or plain yoghurt.',
  '05_022': 'Watermelon is mostly water and provides some carbohydrate. This entry covers the flesh you eat.',
  '05_002': 'Avocado provides mostly unsaturated fat and some fibre. Serve it with greens or orange-fleshed sweet potato.',
  '10_005': 'Plain yoghurt provides protein and calcium. Pair it with oats or fruit for a snack.',
  '10_001': 'Whole milk provides protein and calcium. Add a splash to oats or pap.',
  '11_004': 'Red palm oil is concentrated fat and contains carotenoids. A little brings colour and flavour to the pot.',
  '11_003': 'Groundnut oil is concentrated fat. A small pour changes the energy in a dish.',
  '06_013': 'Egusi kernels contribute both protein and fat. The seed weight and the extra palm oil both influence the energy in egusi soup.',
  '06_008': 'Ogbono kernels contribute fat and fibre and thicken the soup. Added palm oil gives the soup more fat and energy.',
  '03_042': 'Fermented locust beans add flavour. This reference is for soumbala, and moisture and seasoning vary among iru products.',
  '09_057': 'Dried crayfish contributes protein, but a small seasoning amount supplies much less than the per-100 g value suggests.',
  '06_026': 'Groundnut paste contributes fat and protein. Stir a spoonful into oats or sauce.',
  'okro-soup': 'Okra brings fibre and catfish brings protein. Stir the batch and take note of how much fish is in your serving.',
  'ogbono-soup': 'Ogbono kernels supply fat and fibre. If your pot uses more oil or beef, the estimate will differ.',
  'egusi-soup': 'Melon seeds and beef contribute protein. The seeds and added oil contribute fat. A richer pot often has more seeds or added oil.',
  'efo-riro': 'This version uses green amaranth for fibre and beef for protein. Pepper, iru and crayfish bring flavour.',
  'ewedu-soup': 'Jute mallow contributes fibre. Serve it with a protein food such as fish or beans when you want more protein in the meal.',
  'scrambled-eggs': 'Egg supplies protein. The groundnut oil and finished weight affect the fat and energy per 100 g.',
  'eba': 'Eba mainly supplies carbohydrate. Pair it with a vegetable soup and a protein food. More water makes the same garri less concentrated per 100 g.',
  'jollof-rice': 'Rice provides carbohydrate. Try it with fish or beans and a vegetable side.',
  'moi-moi': 'Peeled cowpeas contribute protein and fibre. Pair the steamed pudding with pap or a fruit rich in vitamin C.',
};

const collator = new Intl.Collator('en');
const normalize = text => text.toLocaleLowerCase('en').normalize('NFD').replace(/\p{Diacritic}/gu, '');

function createFoodEntry(food) {
  const article = document.createElement('article');
  article.className = 'glossary-food';
  const title = document.createElement('h3');
  title.textContent = food.name;
  const preparation = document.createElement('p');
  preparation.className = 'food-preparation';
  preparation.textContent = food.preparation;
  preparation.hidden = !food.preparation;

  const values = document.createElement('dl');
  values.className = 'food-values';
  for (const key of nutrients) {
    const pair = document.createElement('div');
    const label = document.createElement('dt');
    const amount = document.createElement('dd');
    label.textContent = nutrientLabels[key];
    amount.textContent = formatNutrient(key, food.per100g[key]) + (food.incomplete?.[key] ? ' (incomplete)' : food.trace?.includes(key) ? ' (trace only)' : '');
    pair.append(label, amount);
    values.append(pair);
  }

  const tip = document.createElement('p');
  tip.className = 'food-tip';
  tip.textContent = foodTips[food.id] ?? '';
  tip.hidden = !tip.textContent;
  const normal=roughGrams(food);
  const keys=['protein','fibre','calcium','iron','folate','zinc','vitaminA']
    .filter(k=>!food.incomplete?.[k]&&Number.isFinite(food.per100g[k])&&food.per100g[k]*normal/100/refs[k]>=.05)
    .sort((a,b)=>food.per100g[b]/refs[b]-food.per100g[a]/refs[a]).slice(0,2);
  const avocado=food.id==='05_002';
  const box=document.createElement('div');box.className='glossary-sections';
  function section(label,copy){
    const el=document.createElement('div'), h=document.createElement('h4'), p=document.createElement('p');
    h.textContent=label;p.textContent=copy;el.append(h,p);box.append(el);
  }
  const seasoning=['13_008','13_015'].includes(food.id);
  section('What it gives you',avocado?'Mostly unsaturated fat, some fibre and a little folate. Fat helps you absorb vitamins such as vitamin A, and fibre helps keep your bowels regular.':seasoning?'Flavour. A little can also add a noticeable amount of sodium.':keys.length?keys.map(k=>nutrientLabels[k]+': '+tips[k][0]).join(' '):food.group==='Dairy and oils'&&food.per100g.fat>=20?'Fat adds energy and helps your body absorb vitamins such as vitamin A.':food.group==='Seeds and seasonings'&&normal<=5?'Mainly used for flavour. A pinch or spoonful can give much less than the per-100 g values suggest.':'Adds variety to meals. See the nutrition details for the nutrients this entry contains.');
  if(avocado) section('If you often get too little', 'Low fibre can contribute to constipation. Too little folate over time can cause anaemia; tiredness or weakness can be signs, but they can have many other causes.');
  else if(keys.length&&!seasoning) section('If you often get too little', keys.map(k=>nutrientLabels[k]+': '+tips[k][1]).join(' '));
  else if(seasoning) section('If you often get too much','Too much sodium can raise blood pressure over time, often without symptoms.');
  section('Try it this way',avocado?'Add a few slices to beans, toast or a salad.':tip.textContent||'Choose the preparation closest to what you ate.');
  const numbers=document.createElement('details'), summary=document.createElement('summary');
  numbers.className='nutrition-details';summary.textContent='Nutrition details per 100 g';
  numbers.append(summary,values);
  const links=[...new Set((avocado?['folate']:keys).filter(k=>guidanceSources[k]))];
  if(links.length){
    const refs=document.createElement('p');refs.className='hint';
    refs.append('About: ');
    for(const [index,key] of links.entries()){
      if(index)refs.append(' · ');
      const link=document.createElement('a');
      link.href=guidanceSources[key];link.textContent=nutrientLabels[key];refs.append(link);
    }
    numbers.append(refs);
  }
  article.append(title, preparation, box, numbers);
  return article;
}

export function setUpGlossary(foods) {
  const search = document.querySelector('#glossary-search');
  const groups = document.querySelector('#glossary-groups');
  const count = document.querySelector('#glossary-count');
  const sortedFoods = [...foods].sort((left, right) => collator.compare(left.name, right.name));

  function render() {
    const query = normalize(search.value.trim());
    const matches = sortedFoods.filter(food => normalize(`${food.name} ${food.preparation}`).includes(query));
    const groupsByName = new Map();

    for (const food of matches) {
      if (!groupsByName.has(food.group)) groupsByName.set(food.group, []);
      groupsByName.get(food.group).push(food);
    }

    count.textContent = matches.length === 0
      ? 'No matching foods. Try a food name or preparation.'
      : `${matches.length} ${matches.length === 1 ? 'entry' : 'entries'}`;

    const panels = [];
    for (const [name, group] of groupsByName) {
      const panel = document.createElement('details');
      panel.className = 'glossary-group';
      panel.open = Boolean(query);
      const title = document.createElement('summary');
      title.textContent = `${name} (${group.length})`;
      const entries = document.createElement('div');
      entries.className = 'glossary-foods';
      entries.append(...group.map(createFoodEntry));
      panel.append(title, entries);
      panels.push(panel);
    }
    groups.replaceChildren(...panels);
  }

  search.addEventListener('input', render);
  render();
}

export function showEggComparison(foodById) {
  const comparison = document.querySelector('#egg-comparison');
  for (const [id, name] of [['08_002', 'Boiled egg'], ['08_003', 'Fried egg']]) {
    const entry = document.createElement('div');
    const title = document.createElement('strong');
    const energy = document.createElement('span');
    const fat = document.createElement('span');
    title.textContent = name;
    energy.textContent = formatNutrient('energy', foodById.get(id).per100g.energy);
    fat.textContent = `${formatNutrient('fat', foodById.get(id).per100g.fat)} fat`;
    entry.append(title, energy, fat);
    comparison.append(entry);
  }
}
