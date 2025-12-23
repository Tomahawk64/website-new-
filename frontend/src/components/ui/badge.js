import React from "react";
import { cn } from "@/lib/utils";

export default function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80",
        className
      )}
      {...props}
    />
  );
}
