import { useState } from "react";
import { Info, Lock } from "lucide-react";
import { FaPaypal } from "react-icons/fa6";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRESET_AMOUNTS, resolveAmount } from "@/lib/donation";
import { PLACEHOLDER_URL, SITE } from "@/lib/site-config";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function PayPalSupport() {
  const [preset, setPreset] = useState<number | null>(25);
  const [custom, setCustom] = useState("");
  const amount = resolveAmount(preset, custom);

  return (
    <section id="paypal" className="relative w-full px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="PAYPAL"
        title="ادعم عبر PayPal"
        description="اختر مبلغًا جاهزًا أو اكتب المبلغ الذي يناسبك. كل مساهمة، مهما كانت، تصنع فرقًا."
      />

      <Reveal className="mx-auto w-full max-w-4xl">
        <div className="shadow-card relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-10">
          <div className="bg-gold-gradient absolute inset-x-0 top-0 h-1" />

          <div role="radiogroup" aria-label="مبلغ الدعم" className="grid grid-cols-6 gap-3 md:grid-cols-5">
            {PRESET_AMOUNTS.map((value, index) => {
              const active = preset === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setPreset(value);
                    setCustom("");
                  }}
                  className={cn(
                    index < 3 ? "col-span-2" : "col-span-3",
                    "cursor-pointer rounded-2xl border py-5 md:col-span-1 font-display text-2xl font-black transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:text-3xl",
                    active
                      ? "bg-gold-gradient shadow-gold -translate-y-1 border-transparent text-primary-foreground"
                      : "border-border bg-secondary text-foreground hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary",
                  )}
                >
                  <span dir="ltr">${value}</span>
                </button>
              );
            })}
            <label
              className={cn(
                "col-span-6 flex items-center gap-2 rounded-2xl border bg-secondary px-4 transition-colors md:col-span-5",
                preset === null && custom !== "" ? "border-primary" : "border-border",
              )}
            >
              <span className="shrink-0 text-sm text-muted-foreground">
                مبلغ مخصص
              </span>
              <Input
                type="number"
                inputMode="decimal"
                min={1}
                dir="ltr"
                placeholder="0"
                aria-label="مبلغ مخصص بالدولار"
                value={custom}
                onFocus={() => setPreset(null)}
                onChange={(event) => {
                  setPreset(null);
                  setCustom(event.target.value);
                }}
                className="h-14 min-w-0 border-0 bg-transparent px-0 text-center font-display text-xl font-bold shadow-none placeholder:text-sm placeholder:font-normal focus-visible:ring-0 md:text-2xl dark:bg-transparent"
              />
              <span className="shrink-0 font-display text-xl font-black text-primary">$</span>
            </label>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <Button
              asChild
              variant="gold"
              size="xl"
              className={cn("w-full md:w-auto md:min-w-80", amount === null && "opacity-60")}
            >
              <a
                href={SITE.paypalUrl}
                aria-disabled={amount === null}
                onClick={(event) => {
                  if (amount === null) {
                    event.preventDefault();
                    toast.error("اكتب مبلغًا صحيحًا (1$ أو أكثر)");
                    return;
                  }
                  if (SITE.paypalUrl === PLACEHOLDER_URL) {
                    event.preventDefault();
                    toast("رابط PayPal سيتم تحديثه قريبًا");
                  }
                }}
              >
                <FaPaypal />
                {amount === null ? (
                  "ادفع عبر PayPal"
                ) : (
                  <span>
                    ادفع <span dir="ltr">${amount}</span> عبر PayPal
                  </span>
                )}
              </a>
            </Button>

            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="size-4 shrink-0 text-success" />
              يتم الدفع بأمان داخل منصة PayPal
            </p>
            <p className="flex items-start gap-2 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              ملاحظة: رابط PayPal مؤقت حاليًا وسيتم تحديثه لاحقًا.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
