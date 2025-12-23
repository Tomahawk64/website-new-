import React from "react";
import { cn } from "@/lib/utils";

export default function Textarea({ className, "data-testid": dataTestId, ...props }) {
  return (
    <textarea
      className={cn(
        "w-full bg-[#020617]/50 border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm min-h-[120px] px-4 py-3 text-[#F8FAFC] placeholder:text-white/40",
        className
      )}
      data-testid={dataTestId}
      {...props}
    />
  );
}
