import RecipesGrid from "@/components/recipes/recipes-grid";
import Fallback from "@/components/ui/fallback";
import PageHeader from "@/components/ui/page-header";
import { getRecipes } from "@/server/actions";
import { Suspense } from "react";

export default function RecipesPage() {
  return (
    <div>
      <PageHeader title="Recipes" />
      <Suspense fallback={<Fallback />}>
        <Recipes />
      </Suspense>
    </div>
  );
}

async function Recipes() {
  const data = await getRecipes();

  return <RecipesGrid recipes={data} />;
}
