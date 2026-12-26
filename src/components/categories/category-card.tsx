import { Category } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.value}`}
      className="w-full border border-zinc-200 p-2.5 space-y-2.5 group"
    >
      <div className="w-full h-44 overflow-hidden relative">
        <Image
          src={category.image_url}
          alt={category.label}
          fill
          className="object-cover transition-all ease-in-out duration-1000 group-hover:scale-105"
        />
      </div>
      <p className="text-lg font-semibold tracking-tighter">{category.label}</p>
    </Link>
  );
}
