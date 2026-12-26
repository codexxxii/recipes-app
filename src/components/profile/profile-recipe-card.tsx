import { Recipe } from "@/lib/types";
import Link from "next/link";
import Button from "../ui/button";
import { LinkIcon } from "lucide-react";
import DeleteRecipeButton from "./delete-recipe-button";
import Image from "next/image";

export default function ProfileRecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div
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
      <div className="w-full flex gap-2.5 items-center">
        <Link href={`/recipes/${recipe.id}`} className="w-1/2">
          <Button size="icon" variant="outline" className="w-full">
            <LinkIcon size={12} />
          </Button>
        </Link>
        <DeleteRecipeButton recipeId={recipe.id} />
      </div>
    </div>
  );
}
