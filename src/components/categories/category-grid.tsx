import { recipeCategories } from "@/lib/constants";
import CategoryCard from "./category-card";

export default function CategoryGrid() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2.5 place-items-start p-5">
      {recipeCategories.map((category) => (
        <CategoryCard category={category} key={category.id} />
      ))}
    </div>
  );
}
