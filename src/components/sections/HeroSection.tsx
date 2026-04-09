import { DraggableCarousel, type DraggableCarouselItem } from "@/components/widgets/draggable-carousel";

export type HeroStat = {
  label: string;
  value: string;
};

export type HeroSectionProps = {
  title: string;
  description: string;
  carouselImages: DraggableCarouselItem[];
};

export function HeroSection({
  title,
  description,
  carouselImages,
}: HeroSectionProps) {
  return (
    <section className="bg-[#8f8794] rounded-2xl overflow-hidden">

      <div className="w-full h-[500px] grid grid-cols-1 lg:grid-cols-4">

        {/* LEFT SIDE */}
        <div className="col-span-1 bg-[#e9e7ec] p-8 flex flex-col h-full">
          <h1 className="text-4xl lg:text-5xl font-semibold text-[#1f1f2e] leading-tight">
            {title}
          </h1>

          <p className="mt-5 text-lg text-[#5c5c6a]">
            {description}
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-3 h-full">
          <DraggableCarousel items={carouselImages} className="w-full h-full" />
        </div>

      </div>

    </section>
  );
}
