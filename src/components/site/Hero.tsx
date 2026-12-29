import { ChevronDown, Heart, Share2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/browser-actions";
import { SITE, STATS } from "@/lib/site-config";

async function shareSite() {
  const url = window.location.href;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: SITE.nameAr, text: SITE.shareText, url });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  await copyText(url, "تم نسخ رابط الموقع");
  if (!navigator.clipboard) toast("انسخ الرابط من شريط العنوان");
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(100svh,62rem)] w-full items-center overflow-hidden px-5 pb-20 pt-28 md:px-10"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-tactical-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="glow-green absolute -start-40 top-10 size-[38rem] opacity-70" />
        <div className="glow-red absolute -end-48 bottom-0 size-[40rem] opacity-60" />
        <div className="glow-gold absolute start-1/2 top-1/3 size-[34rem] -translate-x-1/2 opacity-60 rtl:translate-x-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="fade-up relative mb-8 size-36 md:size-44">
          <div className="ring-spin absolute inset-0 rounded-full" />
          <div className="absolute inset-1 flex items-center justify-center rounded-full bg-background">
            <div className="flex size-full items-center justify-center rounded-full border border-primary/30 bg-card">
              <span
                dir="ltr"
                className="text-gold-gradient font-display text-4xl font-black tracking-widest md:text-5xl"
              >
                {SITE.initials}
              </span>
            </div>
          </div>
          <span className="absolute -bottom-1 start-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-success/40 bg-background px-3 py-1 text-[11px] font-bold text-success rtl:translate-x-1/2">
            <ShieldCheck className="size-3.5" />
            رسمي
          </span>
        </div>

        <p
          dir="ltr"
          className="fade-up mb-3 text-xs font-bold tracking-[0.35em] text-primary [animation-delay:120ms] md:text-sm"
        >
          SUDANESE TACTICAL CELL
        </p>
        <h1 className="fade-up text-4xl font-black leading-[1.25] text-foreground [animation-delay:200ms] sm:text-5xl md:text-7xl md:leading-[1.2]">
          الخلية التكتيكية <span className="text-gold-gradient">السودانية</span>
        </h1>
        <p className="fade-up mt-6 max-w-2xl text-base leading-loose text-muted-foreground [animation-delay:300ms] md:text-xl md:leading-loose">
          محتوى تحليلي وتكتيكي سوداني مستقل. دعمكم هو ما يُبقي القناة مستمرة ويمنحنا القدرة على
          تقديم محتوى أعمق وأدق.
        </p>

        <div className="fade-up mt-9 flex w-full flex-col items-center justify-center gap-3 [animation-delay:400ms] sm:w-auto sm:flex-row">
          <Button asChild variant="gold" size="xl" className="w-full sm:w-auto">
            <a href="#paypal">
              <Heart />
              ادعم الآن
            </a>
          </Button>
          <Button variant="glass" size="xl" className="w-full sm:w-auto" onClick={shareSite}>
            <Share2 />
            مشاركة
          </Button>
        </div>

        <dl className="fade-up mt-14 grid w-full max-w-2xl grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/50 backdrop-blur-md [animation-delay:520ms]">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-5 md:py-6">
              <dd dir="ltr" className="text-gold-gradient font-display text-2xl font-black md:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#paypal"
        aria-label="انتقل إلى قسم الدعم"
        className="absolute bottom-6 start-1/2 -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-primary rtl:translate-x-1/2"
      >
        <ChevronDown className="size-6" />
      </a>
    </section>
  );
}
