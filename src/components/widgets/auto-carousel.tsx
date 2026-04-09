import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaOptionsType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";

import { cn } from "@/lib/utils";

export type CarouselItem = {
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
};

export type AutoCarouselProps = {
  items: CarouselItem[];
  className?: string;
  slideClassName?: string;
  options?: EmblaOptionsType;
  autoplayMs?: number;
  dir?: "ltr" | "rtl";
};

export function AutoCarousel({
  items,
  className,
  slideClassName,
  options,
  autoplayMs = 3200,
  dir = "rtl",
}: AutoCarouselProps) {
  const autoplay = React.useRef(
    Autoplay({
      delay: autoplayMs,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      ...options,
    },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const onSelect = React.useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div dir={dir} className={cn("w-full", className)}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {items.map((item, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <div
                key={item.id}
                className={cn(
                  "min-w-0 flex-[0_0_84%] sm:flex-[0_0_60%] lg:flex-[0_0_46%] px-3",
                  slideClassName
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden rounded-3xl border border-black/10 bg-white/40 backdrop-blur-xl",
                    "shadow-[0_30px_90px_-70px_rgba(0,0,0,0.7)]",
                    "transition-transform duration-700",
                    isActive ? "scale-[1.02]" : "scale-[0.98]"
                  )}
                >
                  <div className="aspect-[16/9] w-full">
                    <img
                      src={item.imageUrl}
                      alt={item.title ?? "carousel image"}
                      className={cn(
                        "h-full w-full object-cover",
                        "transition duration-700",
                        isActive ? "contrast-105 saturate-110" : "opacity-90"
                      )}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  {(item.title || item.subtitle) && (
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="rounded-2xl border border-white/20 bg-black/35 px-4 py-3 text-white backdrop-blur-xl">
                        {item.title && (
                          <div className="text-base font-semibold leading-tight">
                            {item.title}
                          </div>
                        )}
                        {item.subtitle && (
                          <div className="mt-1 text-sm text-white/80">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-2.5 w-2.5 rounded-full border border-black/20 transition",
              i === selectedIndex ? "bg-black" : "bg-black/10 hover:bg-black/20"
            )}
            onClick={() => emblaApi?.scrollTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
