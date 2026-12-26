import { cn } from "@/lib/utils";
import React from "react";

export default function PageHeader({
  title,
  capitalize = false,
  component,
}: {
  title: string;
  capitalize?: boolean;
  component?: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-24 py-5 border-b border-b-zinc-200 px-5 flex justify-between items-center">
      <p
        className={cn(
          "text-5xl font-semibold tracking-tighter",
          capitalize && "capitalize",
        )}
      >
        {title}
      </p>
      {component}
    </div>
  );
}
