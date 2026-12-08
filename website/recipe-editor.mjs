import { calculateRecipe, recipeIngredients } from './recipes.mjs';
import { formatNutrient, nutrientLabels, nutrients } from './nutrients.mjs';

export function createRecipeEditor(foodById, onValidityChange) {
  const panel = document.querySelector('#recipe-editor');
  const ingredientList = document.querySelector('#recipe-ingredients');
  const cookedWeight = document.querySelector('#cooked-weight');
  const reset = document.querySelector('#reset-recipe');
  const recipeError = document.querySelector('#recipe-error');
  const preview = document.querySelector('#recipe-preview');

  let recipe;
  let ingredientRows = [];
  let currentRecipe;

  function refresh() {
    const ingredients = ingredientRows.map(({ food, input }) => ({
      food,
      grams: input.valueAsNumber,
    }));
    const cookedGrams = cookedWeight.valueAsNumber;
    const result = calculateRecipe(ingredients, cookedGrams);

    const isAdjusted = cookedGrams !== recipe.cookedGrams ||
      ingredients.some(({ grams }, index) => grams !== recipe.ingredients[index][1]);
    currentRecipe = result && {
      ...recipe,
      preparation: isAdjusted ? 'Recipe estimate · Adjusted batch' : recipe.preparation,
      per100g: result.per100g,
      incomplete: result.batch.incomplete, trace: nutrients.filter(k => result.batch.traces[k]), estimated: nutrients.filter(k => result.batch.modelled[k]),
      batchIngredients: ingredients,
      cookedGrams,
    };
    recipeError.hidden = Boolean(result);
    preview.hidden = !result;
    onValidityChange(Boolean(result));

    if (!result) return;
    const rows = nutrients.map(key => {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = nutrientLabels[key];
      row.append(label);
      for (const amount of [result.batch.known[key] ? result.batch[key] : null, result.per100g[key]]) {
        const cell = document.createElement('td');
        cell.textContent = formatNutrient(key, amount) + (result.batch.incomplete[key] ? ' (incomplete)' : '');
        row.append(cell);
      }
      return row;
    });
    preview.querySelector('tbody').replaceChildren(...rows);
  }

  function makeIngredient({ food, grams }, index) {
    const label = document.createElement('label');
    label.className = 'recipe-ingredient';
    const title = document.createElement('span');
    title.textContent = food.name;
    if (food.preparation) {
      const preparation = document.createElement('small');
      preparation.textContent = food.preparation;
      title.append(preparation);
    }
    const input = document.createElement('input');
    input.type = 'number';
    input.inputMode = 'decimal';
    input.min = '0';
    input.step = 'any';
    input.required = true;
    input.value = grams;
    input.id = `ingredient-${index}`;
    label.htmlFor = input.id;
    const amount = document.createElement('span');
    amount.className = 'item-amount';
    const unit = document.createElement('span');
    unit.textContent = 'g';
    unit.setAttribute('aria-hidden', 'true');
    input.setAttribute('aria-label', `${food.name}, amount in grams`);
    amount.append(input, unit);
    label.append(title, amount);
    return { food, input, label };
  }

  preview.innerHTML = `<table class="recipe-table">
    <thead><tr><th scope="col">Nutrient</th><th scope="col">Whole batch</th><th scope="col">Per 100 g</th></tr></thead>
    <tbody></tbody>
  </table>`;

  function load(selectedRecipe) {
    recipe = selectedRecipe;
    currentRecipe = null;
    panel.hidden = !recipe;
    panel.open = false;
    if (!recipe) {
      onValidityChange(true);
      return;
    }
    ingredientRows = recipeIngredients(recipe, foodById).map(makeIngredient);
    ingredientList.replaceChildren(...ingredientRows.map(({ label }) => label));
    cookedWeight.value = recipe.cookedGrams;
    refresh();
  }

  function resetWeights() {
    ingredientRows.forEach(({ input }, index) => {
      input.value = recipe.ingredients[index][1];
    });
    cookedWeight.value = recipe.cookedGrams;
    refresh();
  }

  panel.addEventListener('input', refresh);
  reset.addEventListener('click', resetWeights);
  return { load, current: () => currentRecipe };
}
