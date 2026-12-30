import { Lock } from "lucide-react";
import { FaPaypal } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function PayPalSupport() {
  return (
    <section id="paypal" className="relative w-full px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="PAYPAL"
        title="ادعم عبر PayPal"
        description="تختار المبلغ الذي يناسبك في صفحة PayPal نفسها. كل مساهمة، مهما كانت، تصنع فرقًا."
      />

      <Reveal className="mx-auto w-full max-w-4xl">
        <div className="shadow-card relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-10">
          <div className="bg-gold-gradient absolute inset-x-0 top-0 h-1" />

          <div className="flex flex-col items-center gap-4">
            <Button asChild variant="gold" size="xl" className="w-full md:w-auto md:min-w-80">
              <a href={SITE.paypalUrl} target="_blank" rel="noopener noreferrer">
                <FaPaypal />
                ادفع عبر PayPal
              </a>
            </Button>

            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="size-4 shrink-0 text-success" />
              يتم الدفع بأمان داخل منصة PayPal
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
