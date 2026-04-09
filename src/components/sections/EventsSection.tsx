import { ArrowRight, Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Separator } from "@/components/ui/separator";

export type EventCard = {
  title: string;
  /** Day number e.g. "20" */
  day: string;
  /** Month abbreviation e.g. "APR" */
  month: string;
  time: string;
  location: string;
};

export type EventsSectionProps = {
  id?: string;
  title: string;
  /** Left-panel promo headline */
  promoHeadline: string;
  /** Left-panel promo body copy */
  promoBody: string;
  /** Left-panel CTA label */
  promoCtaLabel: string;
  /** Left-panel image URL */
  promoImageUrl: string;
  events: EventCard[];
};

export function EventsSection({
  id = "events",
  title,
  promoHeadline,
  promoBody,
  promoCtaLabel,
  promoImageUrl,
  events,
}: EventsSectionProps) {
  return (
    <section id={id} className="mt-20">
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] items-start">

        {/* ── Left promo panel ── */}
        <ScrollReveal>
          <GlassPanel className="overflow-hidden">
            {/* Image */}
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={promoImageUrl}
                alt={promoHeadline}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              {/* subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Text + CTA */}
            <div className="p-7">
              <h3 className="text-lg font-semibold tracking-tight leading-snug">
                {promoHeadline}
              </h3>
              <p className="mt-2 text-sm text-black/65 leading-relaxed">{promoBody}</p>
              <div className="mt-5">
                <Button size="sm">
                  {promoCtaLabel}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </GlassPanel>
        </ScrollReveal>

        {/* ── Right events list ── */}
        <ScrollReveal delay={0.08}>
          <GlassPanel className="p-7 sm:p-9">
            {/* Section heading row */}
            <div className="flex items-center gap-5 mb-7">
              <h2 className="text-2xl font-semibold tracking-tight whitespace-nowrap">{title}</h2>
              <Separator className="flex-1" />
            </div>

            {/* Event rows */}
            <div className="flex flex-col divide-y divide-black/8">
              {events.map((e, i) => (
                <div
                  key={e.title}
                  className={`flex items-start gap-5 ${i === 0 ? "pb-6" : i === events.length - 1 ? "pt-6" : "py-6"}`}
                >
                  {/* Date block */}
                  <div className="flex flex-col items-center min-w-[3rem] text-center">
                    <span className="text-3xl font-bold leading-none text-black">{e.day}</span>
                    <span className="mt-1 text-[10px] font-semibold tracking-widest uppercase text-black/50">{e.month}</span>
                    <div className="mt-2 h-0.5 w-8 rounded-full bg-black/70" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-black leading-snug">{e.title}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-black/55">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        {e.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {e.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View all link */}
            <div className="mt-2 pt-5 border-t border-black/8">
              <Button variant="ghost" size="sm" className="-ml-2 text-black/70 hover:text-black font-medium">
                View All Events
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
}
