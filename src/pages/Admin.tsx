import { RecipeTypeForm } from "@/components/Admin/RecipeTypeForm";
import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router";

export function Admin() {
  const { user, isLoaded } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";
  console.log(isAdmin);
  if (!isLoaded) {
    return <p className="p-4">Loading...</p>;
  }

  // if (!isAdmin) {
  //   return <Navigate to="/" replace />;
  // }

  return (
    <div className="flex flex-col items-center gap-2 px-4 md:flex-row md:items-start md:justify-between">
      <span className="self-start pt-4 md:pt-0">You are admin!</span>
      <RecipeTypeForm />
    </div>
  );
}
