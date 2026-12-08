import { calculateMeal, isValidGrams, nutrients } from './nutrients.mjs';

// Weights are edible grams as added. cookedGrams is an assumed example
// yield. The calculator lets the cook replace it with the measured yield.
export const recipes = [
  {
    id: 'okro-soup',
    group: 'Nigerian soups',
    name: 'Okro soup',
    preparation: 'Recipe estimate · Catfish and crayfish',
    cookedGrams: 1000,
    ingredients: [
      ['04_017', 400], ['09_108', 170], ['12_019', 430], ['04_018', 60],
      ['04_046', 12], ['11_004', 20], ['09_057', 12],
    ],
  },
  {
    id: 'ogbono-soup',
    group: 'Nigerian soups',
    name: 'Ogbono soup',
    preparation: 'Recipe estimate · Beef and greens',
    cookedGrams: 1050,
    ingredients: [
      ['06_008', 90], ['07_085', 200], ['04_023', 140], ['12_019', 640],
      ['04_018', 60], ['04_046', 10], ['11_004', 25], ['09_057', 12],
    ],
  },
  {
    id: 'egusi-soup',
    group: 'Nigerian soups',
    name: 'Egusi soup',
    preparation: 'Recipe estimate · Beef and greens',
    cookedGrams: 1120,
    ingredients: [
      ['06_013', 150], ['04_023', 300], ['07_085', 180], ['04_021', 100],
      ['04_018', 80], ['04_046', 12], ['11_004', 35], ['09_057', 12], ['12_019', 470],
    ],
  },
  {
    id: 'efo-riro',
    group: 'Nigerian soups',
    name: 'Efo riro (vegetable soup)',
    preparation: 'Recipe estimate · Amaranth, beef and iru',
    cookedGrams: 940,
    ingredients: [
      ['04_023', 430], ['04_047', 150], ['04_021', 140], ['04_018', 70],
      ['04_046', 12], ['07_085', 180], ['11_004', 32], ['03_042', 15],
      ['09_057', 10], ['12_019', 140],
    ],
  },
  {
    id: 'ewedu-soup',
    group: 'Nigerian soups',
    name: 'Ewedu soup',
    preparation: 'Recipe estimate · Jute leaves, iru and crayfish',
    cookedGrams: 550,
    ingredients: [
      ['04_038', 300], ['03_042', 12], ['09_057', 6], ['12_019', 275],
    ],
  },
  {
    id: 'scrambled-eggs',
    group: 'Beans, eggs, meat and fish',
    name: 'Scrambled eggs',
    preparation: 'Recipe estimate · Egg and groundnut oil',
    cookedGrams: 92,
    ingredients: [['08_001', 100], ['11_003', 5]],
  },
  {
    id: 'eba',
    group: 'Grains and starches',
    name: 'Eba',
    preparation: 'Recipe estimate · White garri and water',
    cookedGrams: 380,
    ingredients: [['02_039', 120], ['12_019', 270]],
  },
  {
    id: 'jollof-rice',
    group: 'Grains and starches',
    name: 'Jollof rice',
    preparation: 'Recipe estimate · Tomato and pepper',
    cookedGrams: 1050,
    ingredients: [
      ['01_036', 300], ['04_021', 230], ['04_047', 100], ['04_018', 80],
      ['04_046', 10], ['11_003', 32], ['12_019', 450],
    ],
  },
  {
    id: 'moi-moi',
    group: 'Beans, eggs, meat and fish',
    name: 'Moi moi',
    preparation: 'Recipe estimate · Steamed cowpea pudding',
    cookedGrams: 740,
    ingredients: [
      ['03_045', 225], ['04_047', 115], ['04_018', 65], ['04_046', 8],
      ['11_004', 26], ['12_019', 325],
    ],
  },
];

export function calculateRecipe(ingredients, cookedGrams) {
  if (!isValidGrams(cookedGrams)) return null;
  if (!ingredients.every(({ food, grams }) => food && Number.isFinite(grams) && grams >= 0)) return null;
  if (!ingredients.some(({ grams }) => grams > 0)) return null;

  const batch = calculateMeal(ingredients);
  const per100g = Object.fromEntries(nutrients.map(nutrient => [nutrient, batch.known[nutrient] ? batch[nutrient] * 100 / cookedGrams : null]));
  return { batch, per100g };
}

export function recipeIngredients(recipe, foodById) {
  return recipe.ingredients.map(([id, grams]) => ({ food: foodById.get(id), grams }));
}
