import Button from "@/components/ui/button";
import PageHeader from "@/components/ui/page-header";
import { getRecipe } from "@/server/actions";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function RecipePage({
  params,
}: {
  params: Promise<{ recipeId: string }>;
}) {
  const { recipeId } = await params;
  const data = await getRecipe(recipeId);

  if (!data) {
    return notFound();
  }

  return (
    <div>
      <PageHeader title={data.name} />
      <div className="w-full lg:h-100 border-b border-b-zinc-200 lg:flex">
        <div className="w-full lg:w-1/2 h-100 lg:h-full lg:border-r border-r-zinc-200 relative">
          <Image
            src={data.image_url}
            alt={data.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="w-full lg:w-1/2 h-100 lg:h-full flex flex-col">
          <div className="w-full h-[calc(100%/6)] px-5 flex justify-between items-center border-b  border-b-zinc-200">
            <p>Prep time</p>
            <p>
              {data.prep_time}{" "}
              <span className="text-sm text-zinc-500">mins</span>
            </p>
          </div>
          <div className="w-full h-[calc(100%/6)] px-5 flex justify-between items-center border-b  border-b-zinc-200">
            <p>Cook time</p>
            <p>
              {data.cook_time}{" "}
              <span className="text-sm text-zinc-500">mins</span>
            </p>
          </div>
          <div className="w-full h-[calc(100%/6)] px-5 flex justify-between items-center border-b  border-b-zinc-200">
            <p>Servings</p>
            <p>{data.servings}</p>
          </div>
          <div className="w-full h-[calc(100%/6)] px-5 flex justify-between items-center border-b  border-b-zinc-200">
            <p>Category</p>
            <Link
              href={`/categories/${data.category}`}
              className="underline capitalize"
            >
              {data.category}
            </Link>
          </div>
          <div className="w-full grow px-5 py-2.5">
            <p>{data.description}</p>
          </div>
        </div>
      </div>
      <div className="w-full lg:flex min-h-[calc(100vh-568px)]">
        <div className="w-full lg:w-1/2 lg:border-r border-r-zinc-200 border-b border-b-zinc-200 lg:border-b-0">
          <div className="w-full h-14 px-5 flex justify-start items-center border-b border-b-zinc-200">
            <p className="text-3xl font-semibold tracking-tighter">
              Ingredients
            </p>
          </div>
          <div className="space-y-2.5">
            {data.ingredients.map((i) => (
              <div key={i.id} className="w-full py-2.5 px-5">
                <p>
                  - {i.amount} {i.ingredient}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="w-full h-14 px-5 flex justify-start items-center border-b border-b-zinc-200">
            <p className="text-3xl font-semibold tracking-tighter">
              Instructions
            </p>
          </div>
          <div className="space-y-2.5">
            {data.instructions.map((i, index) => (
              <div key={index} className="w-full flex gap-2.5 py-3 px-5">
                <div>
                  <Button size="icon" type="button">
                    {index + 1}
                  </Button>
                </div>
                <div className="grow">
                  <p>{i}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
