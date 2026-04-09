import * as React from "react";

import { cn } from "@/lib/utils";

export type GlassPanelProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "light" | "dark";
};

export function GlassPanel({ className, tone = "light", ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-xl border backdrop-blur-xl",
        tone === "light"
          ? "border-black/10 bg-white/45 shadow-[0_30px_80px_-60px_rgba(0,0,0,0.7)]"
          : "border-white/10 bg-black/30 text-white shadow-[0_30px_80px_-60px_rgba(0,0,0,0.9)]",
        className
      )}
      {...props}
    />
  );
}
