import { Mail } from "lucide-react";

import { SITE } from "@/lib/site-config";

import { LogoMark } from "./LogoMark";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-card/40">
      <div className="flex w-full flex-col items-center gap-5 px-5 py-12 text-center md:px-10">
        <span className="flex size-14 items-center justify-center rounded-full border border-primary/40 bg-background">
          <LogoMark className="size-10" />
        </span>
        <div>
          <p className="font-display text-lg font-bold text-foreground">{SITE.nameAr}</p>
          <p dir="ltr" className="text-xs tracking-[0.3em] text-muted-foreground">
            {SITE.nameEn.toUpperCase()}
          </p>
        </div>
        <a
          href={`mailto:${SITE.email}`}
          dir="ltr"
          className="inline-flex max-w-full items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Mail className="size-4 shrink-0" />
          <span className="truncate">{SITE.email}</span>
        </a>
        <p className="text-sm text-muted-foreground">
          © <span dir="ltr">{new Date().getUTCFullYear()}</span> {SITE.nameAr}. جميع الحقوق محفوظة.
        </p>
      </div>
      <div className="flag-stripe h-1 w-full" />
    </footer>
  );
}
