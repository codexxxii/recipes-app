import { Recipe } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="w-full border border-zinc-200 p-2.5 space-y-2.5 group"
      title={recipe.name}
    >
      <div className="w-full h-44 overflow-hidden relative">
        <Image
          src={recipe.image_url}
          alt={recipe.name}
          fill
          className="object-cover transition-all ease-in-out duration-1000 group-hover:scale-105"
        />
      </div>
      <p className="text-lg font-semibold tracking-tighter">
        {recipe.name.length > 20
          ? `${recipe.name.slice(0, 19)}...`
          : recipe.name}
      </p>
    </Link>
  );
}
