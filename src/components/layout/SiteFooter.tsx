import { ScrollReveal } from "@/components/ui/scroll-reveal";

export type SiteFooterProps = {
  brandName: string;
};

export function SiteFooter({ brandName }: SiteFooterProps) {
  return (
    <footer className="mt-20 pb-8">
      <ScrollReveal>
        <div className="rounded-3xl border border-black/10 bg-white/30 p-7 backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm font-semibold">{brandName}</div>
            <div className="text-sm text-black/70">
              © {new Date().getFullYear()} All rights reserved.
            </div>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
