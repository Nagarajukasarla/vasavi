import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Separator } from "@/components/ui/separator";

export type ProgramStat = {
  value: string;
  label: string;
};

export type ProgramCard = {
  /** e.g. "01" */
  level: string;
  title: string;
  /** e.g. "Classes 1 – 5" */
  classRange: string;
  /** e.g. "CBSE" */
  board: string;
  description: string;
  subjects: string[];
  highlights: string[];
  stats: ProgramStat[];
  icon: LucideIcon;
};

export type AcademicsSectionProps = {
  id?: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  programs: ProgramCard[];
};

export function AcademicsSection({
  id = "academics",
  title,
  subtitle,
  actionLabel,
  programs,
}: AcademicsSectionProps) {
  return (
    <section id={id} className="mt-20">
      {/* ── Section header ── */}
      <ScrollReveal>
        <GlassPanel className="px-8 py-7 sm:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-1.5 text-sm text-black/60">{subtitle}</p>
            </div>
            <Button size="sm" className="hidden sm:inline-flex shrink-0">
              {actionLabel}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </GlassPanel>
      </ScrollReveal>

      {/* ── Program cards ── */}
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {programs.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.07}>
            <Card className="h-full flex flex-col">
              <CardContent className="flex flex-col flex-1 p-0">

                {/* Card top accent strip */}
                <div className="h-1.5 w-full rounded-t-xl bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

                <div className="flex flex-col flex-1 gap-5 p-6">

                  {/* Level number + title row */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/35">
                        Level {p.level}
                      </span>
                      <h3 className="mt-0.5 text-base font-semibold leading-tight tracking-tight">
                        {p.title}
                      </h3>
                    </div>
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/5">
                      <p.icon className="h-5 w-5 text-black/70" />
                    </div>
                  </div>

                  {/* Class range + board badges */}
                  <div className="flex flex-wrap gap-2">
                    <Badge className="text-[11px] font-semibold">{p.classRange}</Badge>
                    <Badge variant="dark" className="text-[11px]">{p.board}</Badge>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-black/65 leading-relaxed">{p.description}</p>

                  <Separator />

                  {/* Subjects */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-2.5">
                      Key Subjects
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.subjects.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-black/10 bg-black/[0.04] px-2 py-0.5 text-[11px] font-medium text-black/70"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Highlights with check icons */}
                  <div className="flex flex-col gap-2">
                    {p.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2 text-sm text-black/70">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-black/50" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats row — push to bottom */}
                  <div className="mt-auto pt-1">
                    <Separator className="mb-4" />
                    <div className="flex divide-x divide-black/10">
                      {p.stats.map((s) => (
                        <div key={s.label} className="flex-1 px-3 first:pl-0 last:pr-0 text-center">
                          <div className="text-lg font-bold tracking-tight">{s.value}</div>
                          <div className="text-[10px] font-medium uppercase tracking-wide text-black/45">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>

      {/* Mobile CTA */}
      <ScrollReveal delay={0.1}>
        <div className="mt-6 flex justify-center sm:hidden">
          <Button>
            {actionLabel}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </ScrollReveal>
    </section>
  );
}
