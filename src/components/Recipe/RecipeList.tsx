import { useCallback, useState } from "react";
import type { Recipe } from "@/types/Recipe";
import type { RecipeType } from "@/types/RecipeType";
import { RecipeItem } from "./RecipeItem";
import { Button, LoadingSpinner } from "@/components/ui";
import { NoRecipesFound } from "./NoRecipesFound";
import { RecipeListFilter } from "./RecipeListFilters";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";

const PAGE_SIZE = 10;

interface RecipeListProps {
  recipes: Recipe[];
  recipeTypes: RecipeType[];
  savedRecipeIds: string[];
  loadingRecipes: boolean;
  recipesError: string | null;

  onRecipeSaved: (recipe: Recipe) => void;
  onRecipeDelete: (recipeId: string) => void;
  onRecipeComment: (recipeId: string, text: string) => void;
  onDeleteComment: (recipeId: string, commentId: string) => void;

  setSearchTerm: (val: string) => void;
  setRecipeType: (val: string) => void;
}

export function RecipeList({
  recipes,
  recipeTypes,
  savedRecipeIds,
  loadingRecipes,
  recipesError,
  onRecipeSaved,
  onRecipeDelete,
  onRecipeComment,
  onDeleteComment,
  setSearchTerm,
  setRecipeType,
}: RecipeListProps) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(recipes.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRecipes = recipes.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleSearchTerm = useCallback(
    (val: string) => {
      setPage(1);
      setSearchTerm(val);
    },
    [setSearchTerm],
  );

  const handleRecipeType = useCallback(
    (val: string) => {
      setPage(1);
      setRecipeType(val);
    },
    [setRecipeType],
  );

  return (
    <section className="recipe-list">
      <RecipeListFilter
        recipes={recipes}
        recipeTypes={recipeTypes}
        setRecipeType={handleRecipeType}
        setSearchTerm={handleSearchTerm}
      />
      {loadingRecipes && (
        <div className="flex justify-around mt-16">
          <LoadingSpinner />
        </div>
      )}

      {!loadingRecipes && recipesError != null && (
        <div className="text-red-400 text-xl font-semibold mt-4">{recipesError}</div>
      )}

      {!loadingRecipes && !recipesError && recipes.length === 0 && <NoRecipesFound />}

      {!loadingRecipes &&
        !recipesError &&
        recipes.length > 0 &&
        pageRecipes.map((x) => (
          <div className="mt-2" key={x.id}>
            <RecipeItem
              key={x.id}
              recipe={x}
              recipeTypes={recipeTypes}
              savedRecipeIds={savedRecipeIds}
              onRecipeSaved={onRecipeSaved}
              onRecipeDelete={onRecipeDelete}
              onRecipeComment={onRecipeComment}
              onDeleteComment={onDeleteComment}
            />
          </div>
        ))}

      {!loadingRecipes && !recipesError && totalPages > 1 && (
        <nav className="flex justify-center items-center gap-4 my-4" aria-label="Pagination">
          <Button
            variant="text"
            className="disabled:opacity-40"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <CircleChevronLeft />
          </Button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="text"
            type="button"
            className="disabled:opacity-40"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            <CircleChevronRight />
          </Button>
        </nav>
      )}
    </section>
  );
}
