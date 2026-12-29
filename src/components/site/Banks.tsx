import { Clock, Copy, Landmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/browser-actions";
import { BANKS } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ACCENTS = ["bg-primary", "bg-success", "bg-flag-red"] as const;

export function Banks() {
  return (
    <section id="banks" className="relative w-full border-y border-border bg-card/30 px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="التحويل البنكي"
        title="القنوات البنكية السودانية"
        description="حوّل مباشرة من تطبيق بنكك إلى أحد الحسابات التالية، وانسخ رقم الحساب بضغطة واحدة."
      />

      <div className="mx-auto flex w-full max-w-[110rem] flex-wrap justify-center gap-5">
        {BANKS.map((bank, index) => (
          <Reveal
            key={bank.name}
            delay={(index % 4) * 80}
            className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] 2xl:w-[calc(25%-0.94rem)]"
          >
            <article className="group shadow-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <span
                aria-hidden
                className={`absolute inset-y-0 start-0 w-1 ${ACCENTS[index % ACCENTS.length] ?? "bg-primary"}`}
              />
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/50">
                  <Landmark className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-foreground">{bank.name}</h3>
                  <p className="truncate text-sm text-muted-foreground">
                    اسم الحساب: {bank.accountName}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-border bg-background/60 p-4">
                <p className="mb-1 text-xs text-muted-foreground">رقم الحساب</p>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <span
                    dir="ltr"
                    className="truncate text-end font-mono text-xl font-bold tracking-[0.18em] text-foreground md:text-2xl"
                  >
                    {bank.accountNumber}
                  </span>
                  <Button
                    variant="glass"
                    size="sm"
                    className="shrink-0 rounded-full"
                    aria-label={`نسخ رقم حساب ${bank.name}`}
                    onClick={() => copyText(bank.accountNumber, `تم نسخ رقم حساب ${bank.name}`)}
                  >
                    <Copy />
                    نسخ
                  </Button>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-primary">
                <Clock className="size-3.5 shrink-0" />
                سيتم تحديث الرقم قريبًا
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
