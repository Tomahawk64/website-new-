import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-[#D4AF37] text-[#0A1930] hover:bg-[#F59E0B] rounded-sm font-medium px-6 py-3 transition-all duration-300",
  secondary:
    "bg-transparent border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-sm px-6 py-3 transition-all duration-300",
  ghost:
    "text-white/70 hover:text-white hover:bg-white/5 rounded-sm px-4 py-2 transition-all duration-300",
};

export default function Button({
  asChild = false,
  variant = "primary",
  className,
  "data-testid": dataTestId,
  ...props
}) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none",
        variants[variant] || variants.primary,
        className
      )}
      data-testid={dataTestId}
      {...props}
    />
  );
}
