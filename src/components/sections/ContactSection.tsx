import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export type ContactItem = {
  icon: LucideIcon;
  title: string;
  value: string;
};

export type ContactSectionProps = {
  id?: string;
  title: string;
  description: string;
  items: ContactItem[];
};

export function ContactSection({
  id = "contact",
  title,
  description,
  items,
}: ContactSectionProps) {
  return (
    <section id={id} className="mt-20">
      <ScrollReveal>
        <GlassPanel className="p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-3 text-sm text-black/70">{description}</p>
            </div>

            <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
              {items.map((it) => (
                <Card key={it.title} className="rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-black/5">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{it.title}</div>
                        <div className="text-sm text-black/70">{it.value}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </GlassPanel>
      </ScrollReveal>
    </section>
  );
}
