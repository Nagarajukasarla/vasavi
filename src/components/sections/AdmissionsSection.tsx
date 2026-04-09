import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export type AdmissionsSectionProps = {
  id?: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  steps: string[];
};

export function AdmissionsSection({
  id = "admissions",
  title,
  description,
  primaryCta,
  secondaryCta,
  steps,
}: AdmissionsSectionProps) {
  return (
    <section id={id} className="mt-20">
      <ScrollReveal>
        <GlassPanel className="p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-3 text-sm text-black/70">{description}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button>{primaryCta}</Button>
                <Button variant="outline">{secondaryCta}</Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {steps.map((s) => (
                <Card key={s} className="rounded-2xl">
                  <CardContent className="p-5">
                    <div className="text-sm font-semibold">{s}</div>
                    <div className="mt-1 text-sm text-black/70">Quick steps with guidance.</div>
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
