import RecipesGrid from "@/components/recipes/recipes-grid";
import PageHeader from "@/components/ui/page-header";
import { getRecipesBySearch } from "@/server/actions";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query: string }>;
}) {
  const { query } = await searchParams;

  const data = await getRecipesBySearch(query);

  return (
    <div>
      <PageHeader title={`Search results for: ${query}`} />
      <RecipesGrid recipes={data} />
    </div>
  );
}
