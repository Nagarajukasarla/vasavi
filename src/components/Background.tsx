
import * as React from "react";

import { cn } from "@/lib/utils";

export type BackgroundProps = React.PropsWithChildren<{
  className?: string;
}>;

export default function Background({ children, className }: BackgroundProps) {
  return (
    <div className={cn("min-h-screen w-full relative overflow-hidden bg-white", className)}>
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 10%, rgba(255, 249, 145, 0.9) 0%, transparent 60%),
            radial-gradient(circle at 85% 25%, rgba(251, 182, 206, 0.6) 0%, transparent 55%),
            radial-gradient(circle at 50% 80%, rgba(186, 230, 253, 0.55) 0%, transparent 60%)
          `,
          opacity: 0.75,
          mixBlendMode: "multiply",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

