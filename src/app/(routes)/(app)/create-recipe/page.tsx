import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

export default async function RecipeForm() {
  const { isAuthenticated, redirectToSignIn } = await auth();

  if (!isAuthenticated) return redirectToSignIn();

  return (
    <Suspense fallback={<div>loading...</div>}>
      <RecipeForm />
    </Suspense>
  );
}
