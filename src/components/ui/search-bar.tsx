"use client";

import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const router = useRouter();

  const onSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (value.trim().length === 0) return;

    router.push(`/search?query=${encodeURIComponent(value)}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-125 h-8 border border-zinc-200 px-2.5 flex items-center gap-2"
    >
      <SearchIcon size={12} />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        placeholder="Teriyaki chicken, carrots, etc."
        className="grow outline-none"
      />
    </form>
  );
}
