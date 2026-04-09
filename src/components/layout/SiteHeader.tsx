import { GraduationCap, Menu } from "lucide-react";

import { ApplyDialog } from "@/components/ui/apply-dialog";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type NavItem = {
  label: string;
  href: string;
};

export type SiteHeaderProps = {
  brandName: string;
  tagline: string;
  nav: NavItem[];
};

export function SiteHeader({ brandName, tagline, nav }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4">
      <GlassPanel className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-black text-white shadow-[0_12px_30px_-18px_rgba(0,0,0,0.65)]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-2xl font-semibold leading-tight">{brandName}</div>
            <div className="text-xs text-black/70">{tagline}</div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-black/80 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-black">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden sm:inline-flex">
            Schedule a Visit
          </Button>
          <ApplyDialog />

          <div className="sm:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" aria-label="Open menu">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="rounded-l-3xl">
                <SheetHeader>
                  <SheetTitle>{brandName}</SheetTitle>
                </SheetHeader>
                <div className="px-6 pb-6">
                  <div className="grid gap-2">
                    {nav.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <a
                          href={item.href}
                          className="rounded-2xl border border-black/10 bg-white/40 px-4 py-3 text-sm font-medium text-black backdrop-blur-xl"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-2">
                    <Button variant="outline">Schedule a Visit</Button>
                    <ApplyDialog />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </GlassPanel>
    </header>
  );
}
