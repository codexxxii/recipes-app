import { Recipe } from "@/lib/types";
import ProfileRecipeCard from "./profile-recipe-card";

export default function ProfileRecipesGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2.5 place-items-start p-5">
      {recipes.map((recipe) => (
        <ProfileRecipeCard recipe={recipe} key={recipe.id} />
      ))}
    </div>
  );
}
