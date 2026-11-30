import { useRecipeTypeForm } from "@/hooks/useRecipeTypeForm";
import { Button, Input, Textarea } from "../ui";

export function RecipeTypeForm() {
  const {
    recipeTypes,
    isLoading,
    isBusy,
    isEditing,
    error,
    form,
    handleChange,
    handleSubmit,
    handleEdit,
    handleCancel,
    handleDelete,
  } = useRecipeTypeForm();

  return (
    <div className="w-full max-w-md space-y-4 p-4 bg-stone-100 rounded-2xl my-4">
      <h2 className="text-xl font-bold">Recipe Types</h2>

      <form onSubmit={handleSubmit} className="space-y-2">
        <Input
          className="w-full rounded border p-2 text-base"
          placeholder="Name"
          aria-label="Name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          required
        />
        <Textarea
          className="w-full rounded border p-2 text-base"
          placeholder="Description"
          aria-label="Description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button variant="blue" className="w-full sm:w-auto" disabled={isBusy}>
            {isEditing ? "Update" : "Create"}
          </Button>
          {isEditing && (
            <Button variant="stone" className="w-full sm:w-auto" type="button" disabled={isBusy} onClick={handleCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {error && <p className="text-red-600 break-words">{error.message}</p>}
      {isLoading && <p>Loading...</p>}

      <ul className="divide-y max-h-[60dvh] overflow-y-auto py-2 px-3 bg-stone-200 rounded-2xl sm:max-h-[400px] sm:px-4">
        {recipeTypes.map((recipeType) => (
          <li key={recipeType.id} className="flex flex-col gap-1 py-2 sm:flex-row sm:justify-between sm:gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium break-words">{recipeType.name}</p>
              <p className="text-sm text-gray-500 break-words">{recipeType.description}</p>
            </div>

            <div className="flex shrink-0 justify-end gap-3 sm:items-start">
              <Button
                type="button"
                className="min-h-11 px-2 !text-blue-600 sm:min-h-0"
                variant="text"
                disabled={isBusy}
                onClick={() => handleEdit(recipeType)}>
                Edit
              </Button>
              <Button
                type="button"
                className="min-h-11 px-2 text-red-600 sm:min-h-0"
                variant="text"
                disabled={isBusy}
                onClick={() => handleDelete(recipeType)}>
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
