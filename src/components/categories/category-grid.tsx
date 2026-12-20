import { recipeCategories } from "@/lib/constants";
import CategoryCard from "./category-card";

export default function CategoryGrid() {
  return (
    <div className="w-full grid grid-cols-4 gap-2.5 place-items-start p-5">
      {recipeCategories.map((category) => (
        <CategoryCard category={category} key={category.id} />
      ))}
    </div>
  );
}
