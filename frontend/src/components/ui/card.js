import React from "react";
import { cn } from "@/lib/utils";

export default function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "bg-[#0A1930]/40 backdrop-blur-md border border-white/5 hover:border-[#D4AF37]/50 transition-colors duration-500 rounded-lg p-6",
        className
      )}
      {...props}
    />
  );
}
