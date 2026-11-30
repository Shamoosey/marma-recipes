import type { RecipeType } from "@/types/RecipeType";
import { useAuth } from "@clerk/clerk-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as RecipeTypeService from "@/services/recipeTypeService";
import type { CreateUpdateRecipeType } from "@/types/CreateUpdateRecipeType";

const queryKey = ["recipeTypes"];

export function useRecipeTypes() {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  async function requireToken() {
    const token = await getToken();
    if (!token) throw new Error("You must be signed in");
    return token;
  }

  const refreshList = () => queryClient.invalidateQueries({ queryKey });

  const recipeTypes = useQuery({
    queryKey,
    queryFn: RecipeTypeService.fetchRecipeTypes,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const saveMutation = useMutation({
    mutationFn: async ({ id, ...data }: CreateUpdateRecipeType) => {
      const token = await requireToken();
      return id
        ? RecipeTypeService.updateRecipeType({ id, ...data }, token)
        : RecipeTypeService.createNewRecipeType(data, token);
    },
    onSuccess: refreshList,
  });
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => RecipeTypeService.deleteRecipeType(id, await requireToken()),
    onSuccess: refreshList,
  });

  return { recipeTypes, saveMutation, deleteMutation };
}
