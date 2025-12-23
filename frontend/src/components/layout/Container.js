import React from "react";
import { cn } from "@/lib/utils";

export default function Container({ className, ...props }) {
  return (
    <div className={cn("px-6 md:px-12 lg:px-24", className)} {...props} />
  );
}
