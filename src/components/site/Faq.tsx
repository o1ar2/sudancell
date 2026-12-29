import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <section id="faq" className="relative w-full border-y border-border bg-card/30 px-5 py-20 md:px-10 md:py-28">
      <SectionHeading eyebrow="FAQ" title="الأسئلة الشائعة" />

      <Reveal className="mx-auto w-full max-w-3xl">
        <Accordion type="single" collapsible dir="rtl" className="flex flex-col gap-3">
          {FAQS.map((item) => (
            <AccordionItem
              key={item.q}
              value={item.q}
              className="rounded-2xl border border-border bg-card px-5 transition-colors data-[state=open]:border-primary/50 md:px-7"
            >
              <AccordionTrigger className="gap-4 py-5 font-display text-base font-bold hover:text-primary hover:no-underline md:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-loose text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
