import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Separator } from "@/components/ui/separator";

export type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type SchoolStat = {
  value: string;
  label: string;
};

export type AboutSectionProps = {
  id?: string;
  title: string;
  description: string;
  /** Short mission quote shown on the image panel */
  quote?: string;
  /** School image for the left panel */
  imageUrl?: string;
  /** Headline school stats e.g. founded year, total students */
  stats?: SchoolStat[];
  features: FeatureItem[];
};

export function AboutSection({
  id = "about",
  title,
  description,
  quote,
  imageUrl,
  stats,
  features,
}: AboutSectionProps) {
  return (
    <section id={id} className="mt-20">
      <div className="grid gap-6 lg:grid-cols-[5fr_7fr] items-start">

        {/* ── Left: photo + school identity panel ── */}
        <ScrollReveal>
          <GlassPanel className="overflow-hidden h-full flex flex-col">
            {/* School photo */}
            {imageUrl && (
              <div className="relative h-60 w-full overflow-hidden shrink-0">
                <img
                  src={imageUrl}
                  alt={title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                {/* Quote overlaid on image */}
                {quote && (
                  <blockquote className="absolute bottom-0 left-0 right-0 px-6 pb-5">
                    <p className="text-[13px] font-medium italic leading-snug text-white/90">
                      "{quote}"
                    </p>
                  </blockquote>
                )}
              </div>
            )}

            {/* Title + description */}
            <div className="flex flex-col flex-1 gap-5 p-7">
              <div>
                <h2 className="text-xl font-semibold tracking-tight leading-snug">{title}</h2>
                <p className="mt-2.5 text-sm text-black/65 leading-relaxed">{description}</p>
              </div>

              {/* Stats row */}
              {stats && stats.length > 0 && (
                <>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
                    {stats.map((s) => (
                      <div key={s.label} className="flex flex-col gap-0.5">
                        <span className="text-2xl font-bold tracking-tight">{s.value}</span>
                        <span className="text-[11px] font-medium uppercase tracking-widest text-black/45">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </GlassPanel>
        </ScrollReveal>

        {/* ── Right: feature cards grid ── */}
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.07}>
              <Card className="group h-full transition-shadow duration-300 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.2)]">
                <CardContent className="flex flex-col gap-4 p-6">
                  {/* Number + icon row */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-black/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-black/5 ring-1 ring-black/8 transition-colors duration-300 group-hover:bg-black/10">
                      <f.icon className="h-5 w-5 text-black/70" />
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-sm font-semibold leading-snug tracking-tight">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-black/60 leading-relaxed">{f.description}</p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="mt-auto h-0.5 w-8 rounded-full bg-black/15 transition-all duration-300 group-hover:w-14 group-hover:bg-black/40" />
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
