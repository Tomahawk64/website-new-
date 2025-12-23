import React from "react";
import { cn } from "@/lib/utils";

export default function Select({ className, children, "data-testid": dataTestId, ...props }) {
  return (
    <select
      className={cn(
        "w-full bg-[#020617]/50 border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm h-12 px-4 text-[#F8FAFC]",
        className
      )}
      data-testid={dataTestId}
      {...props}
    >
      {children}
    </select>
  );
}
