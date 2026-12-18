import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-[#18181b] text-[#d4d4d8] hover:bg-zinc-800",

  outline:
    "border border-zinc-300 bg-transparent text-[#18181b] hover:bg-zinc-100",

  ghost: "bg-transparent text-[#18181b] hover:bg-zinc-200",

  destructive: "bg-red-100 text-red-700 hover:bg-red-200",

  secondary: "bg-zinc-200 text-[#18181b] hover:bg-zinc-300",

  link: "bg-transparent text-[#18181b] underline-offset-4 hover:underline",
};

const sizes = {
  default: "h-8 px-3 text-sm",
  sm: "h-6 px-2 text-xs",
  lg: "h-10 px-5 text-base",
  icon: "size-8",
  "icon-sm": "size-6",
  "icon-lg": "size-10",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export default function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "whitespace-nowrap font-medium",
        "cursor-pointer select-none",
        "transition-colors duration-150",
        "outline-none",
        "focus-visible:ring-2 focus-visible:ring-zinc-400",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

export type { ButtonProps };
