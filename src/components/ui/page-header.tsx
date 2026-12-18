import React from "react";

export default function PageHeader({
  title,
  component,
}: {
  title: string;
  component?: React.ReactNode;
}) {
  return (
    <div className="w-full h-24 border-b border-b-zinc-100 px-5 flex justify-between items-center">
      <p className="text-5xl font-semibold tracking-tighter">{title}</p>
      {component}
    </div>
  );
}
