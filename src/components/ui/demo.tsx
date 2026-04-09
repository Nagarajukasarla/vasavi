import { cn } from "@/lib/utils";

export const Component = () => {
  return (
    <div className={cn("min-h-screen w-full bg-white relative overflow-hidden")}>
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
       radial-gradient(circle at center, #fbb6ce, transparent)
     `,
        }}
      />
    </div>
  );
};

export default Component;
