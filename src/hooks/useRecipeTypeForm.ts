import type { RecipeType } from "@/types/RecipeType";
import { useState, type FormEvent } from "react";
import { useRecipeTypes } from "./useRecipeTypes";
import type { CreateUpdateRecipeType } from "@/types/CreateUpdateRecipeType";

const emptyForm: CreateUpdateRecipeType = { id: undefined, name: "", description: "" };

export function useRecipeTypeForm() {
  const { recipeTypes, saveMutation, deleteMutation } = useRecipeTypes();
  const [form, setForm] = useState<CreateUpdateRecipeType>(emptyForm);

  function resetErrors() {
    saveMutation.reset();
    deleteMutation.reset();
  }

  function handleChange(field: "name" | "description", value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    resetErrors();
    saveMutation.mutate(form, { onSuccess: () => setForm(emptyForm) });
  }

  function handleEdit(recipeType: RecipeType) {
    resetErrors();
    setForm(recipeType);
  }

  function handleCancel() {
    resetErrors();
    setForm(emptyForm);
  }

  function handleDelete({ id, name }: RecipeType) {
    if (!window.confirm(`Delete "${name}"?`)) return;
    resetErrors();
    deleteMutation.mutate(id, {
      onSuccess: () => setForm((current) => (current.id === id ? emptyForm : current)),
    });
  }

  return {
    recipeTypes: recipeTypes.data ?? [],
    isLoading: recipeTypes.isPending,
    isBusy: saveMutation.isPending || deleteMutation.isPending,
    isEditing: Boolean(form.id),
    error: recipeTypes.error ?? saveMutation.error ?? deleteMutation.error,
    form,
    handleChange,
    handleSubmit,
    handleEdit,
    handleCancel,
    handleDelete,
  };
}
