import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-ink text-canvas hover:bg-ink/85",
        outline: "border border-ink text-ink hover:bg-ink hover:text-canvas",
        subtle: "border border-line bg-surface text-ink hover:border-ink",
        light: "bg-surface text-ink hover:bg-sand",
        link: "tracking-normal normal-case underline underline-offset-4 hover:text-accent",
      },
      // 44px minimum touch target on the default sizes.
      size: { md: "h-11 px-6", lg: "h-12 px-8", icon: "size-11", inline: "h-auto p-0" },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, block, asChild, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      type={asChild ? type : (type ?? "button")}
      className={cn(buttonVariants({ variant, size, block }), className)}
      {...props}
    />
  );
}
