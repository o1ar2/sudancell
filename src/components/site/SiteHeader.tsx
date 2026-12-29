import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site-config";

import { LogoMark } from "./LogoMark";

const NAV = [
  { href: "#paypal", label: "PayPal" },
  { href: "#banks", label: "البنوك" },
  { href: "#social", label: "التواصل" },
  { href: "#faq", label: "الأسئلة" },
  { href: "#share", label: "المشاركة" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="flag-stripe h-0.5 w-full" />
      <div className="grid min-h-16 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 sm:px-5 md:px-10 lg:flex lg:justify-between lg:gap-6">
        <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <LogoMark priority className="size-9 shrink-0 sm:size-10" />
          <span className="min-w-0 text-balance font-display text-[13px] leading-tight font-bold text-foreground min-[400px]:text-sm sm:whitespace-nowrap md:text-base">
            {SITE.nameAr}
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          asChild
          variant="gold"
          className="h-11 shrink-0 rounded-full px-4 font-display text-sm font-black sm:px-6 sm:text-base [&_svg]:size-[18px]"
        >
          <a href="#paypal">
            <Heart className="fill-current" />
            ادعم الآن
          </a>
        </Button>
      </div>
    </header>
  );
}
