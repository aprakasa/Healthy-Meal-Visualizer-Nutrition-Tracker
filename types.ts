export enum DietaryGoal {
  NONE = 'none',
  WEIGHT_LOSS = 'weight-loss',
  MAINTENANCE = 'maintenance',
  MUSCLE_GAIN = 'muscle-gain',
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Ingredient {
  name: string;
  quantity: string;
  unit: string;
}

export interface RecipeResult {
  recipeName: string;
  ingredients: Ingredient[];
  steps: string[];
  nutrition: NutritionInfo;
  tip: string;
  imagePrompt: string;
}

export interface SavedRecipe {
  id: string;
  recipeName: string;
  ingredients: Ingredient[];
  userInputIngredients: string;
  nutrition: NutritionInfo;
  steps: string[];
  tip: string;
}