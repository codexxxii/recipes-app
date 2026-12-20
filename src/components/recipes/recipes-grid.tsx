import { Recipe } from "@/lib/types";
import RecipeCard from "./recipe-card";

export default function RecipesGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="w-full grid grid-cols-4 gap-2.5 place-items-start p-5">
      {recipes.map((recipe) => (
        <RecipeCard recipe={recipe} key={recipe.id} />
      ))}
    </div>
  );
}
