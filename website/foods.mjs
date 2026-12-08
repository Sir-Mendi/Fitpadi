import { extraFoods } from './extra-foods.mjs';
import { composition, sourceTrace, sourceEstimates } from "./composition.mjs";
// FAO/INFOODS Food Composition Table for Western Africa (2019).
// Worksheet: 03 NV_sum_39 (per 100g EP). Each id is the source's food code.
// Energy is in kcal. Protein, available carbohydrate, fat and fibre are in g.
// Add another record to this array to make it available in the calculator.
const baseFoods = [
  {
    id: '01_069', group: 'Grains and starches', name: 'White rice', preparation: 'Boiled, drained',
    per100g: { energy: 118, protein: 2.3, carbs: 26.4, fat: 0.2, fibre: 0.6 },
  },
  {
    id: '01_133', group: 'Grains and starches', name: 'Oats', preparation: 'Plain porridge',
    per100g: { energy: 65, protein: 2.1, carbs: 10.3, fat: 1.4, fibre: 1.8 },
  },
  {
    id: '01_046', group: 'Grains and starches', name: 'White bread', preparation: 'Unfortified',
    per100g: { energy: 249, protein: 7.5, carbs: 50.5, fat: 1.3, fibre: 2.9 },
  },
  {
    id: '02_039', group: 'Grains and starches', name: 'White garri', preparation: 'Dry',
    per100g: { energy: 351, protein: 1.2, carbs: 82.9, fat: 0.5, fibre: 5 },
  },
  {
    id: '02_035', group: 'Grains and starches', name: 'Yam', preparation: 'Boiled, drained',
    per100g: { energy: 136, protein: 1.9, carbs: 28.7, fat: 0.2, fibre: 6 },
  },
  {
    id: '02_059', group: 'Grains and starches', name: 'Ripe plantain', preparation: 'Boiled, orange flesh',
    per100g: { energy: 127, protein: 1.1, carbs: 28.9, fat: 0.3, fibre: 2.2 },
  },
  {
    id: '02_072', group: 'Grains and starches', name: 'Sweet potato', preparation: 'Boiled, orange flesh',
    per100g: { energy: 91, protein: 1, carbs: 19.8, fat: 0.2, fibre: 3 },
  },
  {
    id: '03_028', group: 'Beans, eggs, meat and fish', name: 'Brown beans (cowpeas)', preparation: 'Boiled, drained',
    per100g: { energy: 122, protein: 8.9, carbs: 17.6, fat: 0.7, fibre: 4.8 },
  },
  {
    id: '08_002', group: 'Beans, eggs, meat and fish', name: 'Egg', preparation: 'Boiled, shelled',
    per100g: { energy: 150.2, protein: 13.5, carbs: 0.2, fat: 10.6, fibre: 0 },
  },
  {
    id: '07_035', group: 'Beans, eggs, meat and fish', name: 'Chicken', preparation: 'Grilled, skinless light meat',
    per100g: { energy: 149, protein: 29.5, carbs: 0, fat: 3.5, fibre: 0 },
  },
  {
    id: '09_025', group: 'Beans, eggs, meat and fish', name: 'Mackerel', preparation: 'Grilled fillet',
    per100g: { energy: 150.2, protein: 24.5, carbs: 0, fat: 5.8, fibre: 0 },
  },
  {
    id: '05_028', group: 'Fruit and vegetables', name: 'Banana', preparation: 'Ripe, yellow flesh',
    per100g: { energy: 89, protein: 1.3, carbs: 19.2, fat: 0.2, fibre: 2.7 },
  },
  {
    id: '05_016', group: 'Fruit and vegetables', name: 'Orange', preparation: 'Raw, peeled',
    per100g: { energy: 44, protein: 0.7, carbs: 8.7, fat: 0.4, fibre: 1.7 },
  },
  {
    id: '04_042', group: 'Fruit and vegetables', name: 'Okra', preparation: 'Boiled pods, drained',
    per100g: { energy: 31, protein: 1.5, carbs: 3.8, fat: 0.2, fibre: 3.7 },
  },
  {
    id: '10_005', group: 'Dairy and oils', name: 'Plain yoghurt', preparation: 'Whole cow’s milk',
    per100g: { energy: 82, protein: 2.9, carbs: 7.1, fat: 4.7, fibre: 0 },
  },
  {
    id: '11_004', group: 'Dairy and oils', name: 'Red palm oil', preparation: '',
    per100g: { energy: 898, protein: 0, carbs: 0, fat: 99.8, fibre: 0 },
  },
  {
    id: '01_035', group: 'Grains and starches', name: 'Brown rice', preparation: 'Boiled, drained',
    per100g: { energy: 138, protein: 3.1, carbs: 29.1, fat: 0.6, fibre: 1.8 },
  },
  {
    id: '01_007', group: 'Grains and starches', name: 'Yellow maize (corn)', preparation: 'Boiled, kernels only',
    per100g: { energy: 113, protein: 3, carbs: 21, fat: 1.2, fibre: 3 },
  },
  {
    id: '01_048', group: 'Grains and starches', name: 'Wholemeal bread', preparation: 'Unfortified',
    per100g: { energy: 232, protein: 11.1, carbs: 37.6, fat: 2.8, fibre: 6.4 },
  },
  {
    id: '01_100', group: 'Grains and starches', name: 'Pap (ogi / akamu)', preparation: 'Cooked, fermented white maize',
    per100g: { energy: 52, protein: 1.1, carbs: 8.8, fat: 1, fibre: 1.4 },
  },
  {
    id: '02_041', group: 'Grains and starches', name: 'Cassava fufu (akpu)', preparation: 'Wet fermented paste reference',
    per100g: { energy: 165, protein: 1, carbs: 38.7, fat: 0.4, fibre: 1.7 },
  },
  {
    id: '02_062', group: 'Grains and starches', name: 'Unripe plantain', preparation: 'Boiled, pale flesh',
    per100g: { energy: 151, protein: 1.8, carbs: 30.3, fat: 1.1, fibre: 6.2 },
  },
  {
    id: '02_084', group: 'Grains and starches', name: 'Fried plantain (dodo)', preparation: 'Deep-fried in vegetable oil',
    per100g: { energy: 375, protein: 2.1, carbs: 51.7, fat: 16.9, fibre: 3.7 },
  },
  {
    id: '02_082', group: 'Grains and starches', name: 'Fried yam', preparation: 'Deep-fried in vegetable oil',
    per100g: { energy: 262, protein: 3.6, carbs: 39.6, fat: 8, fibre: 8.8 },
  },
  {
    id: '03_012', group: 'Beans, eggs, meat and fish', name: 'Bambara groundnuts (okpa beans)', preparation: 'Boiled, drained',
    per100g: { energy: 161, protein: 9.8, carbs: 16.8, fat: 2.9, fibre: 14.5 },
  },
  {
    id: '08_003', group: 'Beans, eggs, meat and fish', name: 'Fried egg', preparation: 'Fried in oil',
    per100g: { energy: 197, protein: 13.6, carbs: 2, fat: 14.9, fibre: 0 },
  },
  {
    id: '07_085', group: 'Beans, eggs, meat and fish', name: 'Lean beef', preparation: 'Stewed, edible meat',
    per100g: { energy: 185, protein: 31.7, carbs: 0, fat: 6.4, fibre: 0 },
  },
  {
    id: '09_108', group: 'Beans, eggs, meat and fish', name: 'Catfish', preparation: 'Boiled fillet',
    per100g: { energy: 121, protein: 19.9, carbs: 0, fat: 4.6, fibre: 0 },
  },
  {
    id: '09_043', group: 'Beans, eggs, meat and fish', name: 'Tilapia', preparation: 'Grilled fillet',
    per100g: { energy: 111.5, protein: 23.6, carbs: 0, fat: 1.9, fibre: 0 },
  },
  {
    id: '09_037', group: 'Beans, eggs, meat and fish', name: 'Canned sardines', preparation: 'Oil drained, bones included',
    per100g: { energy: 239, protein: 24.8, carbs: 0, fat: 15.5, fibre: 0 },
  },
  {
    id: '04_017', group: 'Fruit and vegetables', name: 'Okra (okro)', preparation: 'Fresh pods, raw ingredient',
    per100g: { energy: 34, protein: 1.7, carbs: 4.2, fat: 0.2, fibre: 4.1 },
  },
  {
    id: '04_023', group: 'Fruit and vegetables', name: 'Green amaranth (efo tete)', preparation: 'Fresh leaves, raw ingredient',
    per100g: { energy: 40, protein: 4.1, carbs: 3, fat: 0.4, fibre: 3.8 },
  },
  {
    id: '04_078', group: 'Fruit and vegetables', name: 'Waterleaf', preparation: 'Fresh leaves, raw ingredient',
    per100g: { energy: 40, protein: 2.3, carbs: 4.3, fat: 0.7, fibre: 3.9 },
  },
  {
    id: '04_038', group: 'Fruit and vegetables', name: 'Jute mallow (ewedu leaves)', preparation: 'Fresh leaves, raw ingredient',
    per100g: { energy: 48, protein: 4.2, carbs: 3.2, fat: 0.3, fibre: 8.3 },
  },
  {
    id: '04_021', group: 'Fruit and vegetables', name: 'Tomato', preparation: 'Ripe, raw',
    per100g: { energy: 22, protein: 1.1, carbs: 3.4, fat: 0.2, fibre: 1.4 },
  },
  {
    id: '04_018', group: 'Fruit and vegetables', name: 'Onion', preparation: 'Fresh, raw',
    per100g: { energy: 37, protein: 1.1, carbs: 7.1, fat: 0.1, fibre: 1.8 },
  },
  {
    id: '04_047', group: 'Fruit and vegetables', name: 'Red bell pepper (tatashe)', preparation: 'Fresh, raw',
    per100g: { energy: 48, protein: 2, carbs: 7.1, fat: 0.8, fibre: 2.5 },
  },
  {
    id: '04_046', group: 'Fruit and vegetables', name: 'Chilli pepper', preparation: 'Fresh, raw',
    per100g: { energy: 47, protein: 1.8, carbs: 7.5, fat: 0.3, fibre: 3.5 },
  },
  {
    id: '05_015', group: 'Fruit and vegetables', name: 'Mango', preparation: 'Ripe, orange flesh',
    per100g: { energy: 70, protein: 0.6, carbs: 15.3, fat: 0.2, fibre: 1.8 },
  },
  {
    id: '05_017', group: 'Fruit and vegetables', name: 'Pawpaw', preparation: 'Ripe flesh',
    per100g: { energy: 59, protein: 0.4, carbs: 13, fat: 0.1, fibre: 2.1 },
  },
  {
    id: '05_022', group: 'Fruit and vegetables', name: 'Watermelon', preparation: 'Raw flesh',
    per100g: { energy: 25, protein: 0.5, carbs: 5, fat: 0.1, fibre: 0.9 },
  },
  {
    id: '05_002', group: 'Fruit and vegetables', name: 'Avocado', preparation: 'Raw flesh',
    per100g: { energy: 156, protein: 1.6, carbs: 2.1, fat: 14.8, fibre: 4 },
  },
  {
    id: '10_001', group: 'Dairy and oils', name: 'Whole cow’s milk', preparation: 'Pasteurised or UHT',
    per100g: { energy: 64, protein: 3.3, carbs: 5.1, fat: 3.4, fibre: 0 },
  },
  {
    id: '11_003', group: 'Dairy and oils', name: 'Groundnut oil', preparation: 'Unfortified',
    per100g: { energy: 900, protein: 0, carbs: 0, fat: 100, fibre: 0 },
  },
  {
    id: '06_013', group: 'Seeds and seasonings', name: 'Egusi seeds', preparation: 'Dried melon kernels',
    per100g: { energy: 574, protein: 27.6, carbs: 11.6, fat: 45, fibre: 6 },
  },
  {
    id: '06_008', group: 'Seeds and seasonings', name: 'Ogbono kernels', preparation: 'Dried bush mango kernels',
    per100g: { energy: 650, protein: 7.6, carbs: 5.5, fat: 62.6, fibre: 17.3 },
  },
  {
    id: '03_042', group: 'Seeds and seasonings', name: 'Iru (fermented locust beans)', preparation: 'Soumbala reference',
    per100g: { energy: 375, protein: 33.1, carbs: 18.4, fat: 15.6, fibre: 14.5 },
  },
  {
    id: '09_057', group: 'Seeds and seasonings', name: 'Crayfish', preparation: 'Dried whole shrimp reference',
    per100g: { energy: 322, protein: 63.1, carbs: 7.9, fat: 4.2, fibre: 0 },
  },
  {
    id: '06_026', group: 'Seeds and seasonings', name: 'Groundnut paste', preparation: 'Plain, groundnuts only',
    per100g: { energy: 605, protein: 23.9, carbs: 11, fat: 49.9, fibre: 8.3 },
  },
  {
    id: '08_001', group: 'Recipe ingredients', name: 'Whole egg', preparation: 'Raw, shelled', ingredientOnly: true,
    per100g: { energy: 150, protein: 13.5, carbs: 0.2, fat: 10.6, fibre: 0 },
  },
  {
    id: '01_036', group: 'Dry ingredients', name: 'White rice', preparation: 'Dry polished grains',
    per100g: { energy: 351, protein: 6.8, carbs: 78.6, fat: 0.6, fibre: 1.9 },
  },
  {
    id: '03_045', group: 'Recipe ingredients', name: 'Peeled cowpeas', preparation: 'Dry, raw', ingredientOnly: true,
    per100g: { energy: 334, protein: 23.1, carbs: 50.6, fat: 1.4, fibre: 13.1 },
  },
  {
    id: '12_019', group: 'Recipe ingredients', name: 'Water', preparation: '', ingredientOnly: true,
    per100g: { energy: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 },
  },
];

export const foods = [...baseFoods,
  { id: '03_027', group: 'Dry ingredients', name: 'Brown beans (cowpeas)', preparation: 'Dry, raw', per100g: {energy: 326, protein: 23.6, carbs: 47.1, fat: 1.9, fibre: 12.8} },
].map(food => ({ ...food, per100g: { ...food.per100g, ...composition[food.id] }, trace: sourceTrace[food.id] || [], estimated: sourceEstimates[food.id] || [] })).concat(extraFoods);

// Small-use foods should not default to a whole bowl or glass.
const specificPortions = {'11_003':5,'11_004':5,'04_046':5,'06_026':15,'04_047':60,'04_018':40,'09_057':5,'03_042':5};
for(const food of foods) if(specificPortions[food.id])food.quickGrams=specificPortions[food.id];
