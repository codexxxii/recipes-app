import ProfileRecipesGrid from "@/components/profile/profile-recipes-grid";
import PageHeader from "@/components/ui/page-header";
import { getUserRecipes } from "@/server/actions";
import { auth } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  await auth.protect();

  const data = await getUserRecipes();

  return (
    <div>
      <PageHeader title="Profile" />
      <ProfileRecipesGrid recipes={data} />
    </div>
  );
}
