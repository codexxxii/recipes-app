import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CheckCircle2,
  CircleAlert,
  TriangleAlert,
  Info,
  LoaderCircle,
} from "lucide-react";

export default function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      duration={4000}
      gap={8}
      icons={{
        success: <CheckCircle2 size={16} />,
        error: <CircleAlert size={16} />,
        warning: <TriangleAlert size={16} />,
        info: <Info size={16} />,
        loading: <LoaderCircle size={16} className="animate-spin" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: `
            flex items-center gap-3
            w-full p-3
            bg-zinc-100 text-zinc-900
            border border-zinc-300
            rounded-none shadow-none
            font-sans text-sm
          `,
          title: "text-sm font-medium tracking-tight",
          description: "text-xs text-zinc-500 leading-relaxed",
          content: "flex flex-1 flex-col gap-1 min-w-0",
          icon: "flex shrink-0 items-center justify-center",

          success: "[&_[data-icon]]:text-zinc-900",
          error: "[&_[data-icon]]:text-red-600",
          warning: "[&_[data-icon]]:text-amber-600",
          info: "[&_[data-icon]]:text-zinc-600",
          loading: "[&_[data-icon]]:text-zinc-500",

          actionButton: `
            h-8 px-3 text-sm font-medium
            bg-zinc-900 text-zinc-300
            rounded-none cursor-pointer
            hover:bg-zinc-800
            transition-colors duration-150
          `,
          cancelButton: `
            h-8 px-3 text-sm font-medium
            bg-transparent text-zinc-900
            rounded-none cursor-pointer
            hover:bg-zinc-200
            transition-colors duration-150
          `,
          closeButton: `
            bg-zinc-100 text-zinc-500
            border border-zinc-300
            rounded-none shadow-none
            hover:bg-zinc-200 hover:text-zinc-900
            transition-colors duration-150
          `,
        },
      }}
      {...props}
    />
  );
}
