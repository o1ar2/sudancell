import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/browser-actions";
import { BANKS } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ACCENTS = ["bg-primary", "bg-success", "bg-flag-red"] as const;

/** يصغّر الرقم الطويل بقدر الحاجة ليظهر كاملًا داخل البطاقة دون اقتطاع. */
function accountNumberStyle(accountNumber: string) {
  const spacing = accountNumber.length > 10 ? 0.04 : 0.18;
  const widthInEm = (accountNumber.length * (0.62 + spacing)).toFixed(2);
  return {
    letterSpacing: `${spacing}em`,
    fontSize: `min(var(--number-size), calc(100cqi / ${widthInEm}))`,
  };
}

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
            key={bank.nameEn}
            delay={(index % 4) * 80}
            className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] 2xl:w-[calc(25%-0.94rem)]"
          >
            <article className="group shadow-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <span
                aria-hidden
                className={`absolute inset-y-0 start-0 w-1 ${ACCENTS[index % ACCENTS.length] ?? "bg-primary"}`}
              />
              <div className="bg-logo-surface flex h-24 w-full items-center justify-center rounded-xl px-6 py-4">
                {bank.logoUrl ? (
                  <img
                    src={bank.logoUrl}
                    alt={`شعار ${bank.nameAr}`}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain"
                  />
                ) : (
                  <span
                    dir="ltr"
                    aria-hidden
                    className="font-display text-2xl font-black tracking-[0.2em] text-primary-foreground"
                  >
                    {bank.badge}
                  </span>
                )}
              </div>

              <div className="mt-5 min-w-0">
                <h3 className="text-lg font-bold text-foreground">{bank.nameAr}</h3>
                <p dir="ltr" className="truncate text-end text-sm font-medium text-muted-foreground">
                  {bank.nameEn}
                </p>
                <p className="mt-2 truncate text-sm text-muted-foreground">
                  اسم الحساب: {bank.accountName}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-dashed border-border bg-background/60 p-4">
                <p className="mb-1 text-xs text-muted-foreground">رقم الحساب</p>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="@container min-w-0 [--number-size:1.25rem] md:[--number-size:1.5rem]">
                    <span
                      dir="ltr"
                      style={accountNumberStyle(bank.accountNumber)}
                      className="block text-end font-mono font-bold whitespace-nowrap text-foreground"
                    >
                      {bank.accountNumber}
                    </span>
                  </div>
                  <Button
                    variant="glass"
                    size="sm"
                    className="shrink-0 rounded-full"
                    aria-label={`نسخ رقم حساب ${bank.nameAr}`}
                    onClick={() => copyText(bank.accountNumber, `تم نسخ رقم حساب ${bank.nameAr}`)}
                  >
                    <Copy />
                    نسخ
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
