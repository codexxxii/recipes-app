import RecipesGrid from "@/components/recipes/recipes-grid";
import PageHeader from "@/components/ui/page-header";
import { getRecipesByCategory } from "@/server/actions";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = await getRecipesByCategory(category);

  return (
    <div>
      <PageHeader title={category} capitalize />
      <RecipesGrid recipes={data} />
    </div>
  );
}
