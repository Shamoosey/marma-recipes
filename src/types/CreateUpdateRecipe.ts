export interface CreateUpdateRecipe {
  id?: string;
  name: string;
  description: string;
  recipeTypeId: string;

  ingredients: string[];
  steps: string[];

  referenceUrl?: string;

  servings?: string;
  prepTime?: number; // mins
  cookTime?: number; // mins
  ovenTemp?: number;
  imageUrl?: string | null;
  imageKey?: string | null;
}
