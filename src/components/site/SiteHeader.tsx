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
      <div className="flex h-16 w-full items-center justify-between gap-4 px-5 md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background">
            <LogoMark className="size-7" />
          </span>
          <span className="truncate font-display text-sm font-bold text-foreground md:text-base">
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
        <Button asChild variant="gold" className="shrink-0 rounded-full px-5">
          <a href="#paypal">
            <Heart />
            ادعم الآن
          </a>
        </Button>
      </div>
    </header>
  );
}
