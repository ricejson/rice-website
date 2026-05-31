import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-zinc-300 focus-visible:ring-2 focus-visible:ring-zinc-500/50 aria-invalid:ring-red-500/50 aria-invalid:border-red-500",
  {
    variants: {
      variant: {
        default:
          "bg-zinc-50 text-zinc-900 hover:bg-zinc-200",
        destructive:
          "bg-red-700 text-white hover:bg-red-600",
        outline:
          "border border-zinc-700 bg-transparent hover:bg-zinc-800 hover:text-zinc-50",
        secondary:
          "bg-zinc-800 text-zinc-50 hover:bg-zinc-700",
        ghost:
          "hover:bg-zinc-800 hover:text-zinc-50",
        link: "text-zinc-50 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md gap-1.5 px-3",
        lg: "h-10 rounded-md px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
