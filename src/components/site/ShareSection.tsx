import { Link2 } from "lucide-react";
import type { IconType } from "react-icons";
import { FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/browser-actions";
import { SITE } from "@/lib/site-config";

import { Reveal } from "./Reveal";

const TARGETS: { name: string; Icon: IconType; build: (url: string, text: string) => string }[] = [
  {
    name: "WhatsApp",
    Icon: FaWhatsapp,
    build: (url, text) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  },
  {
    name: "Telegram",
    Icon: FaTelegram,
    build: (url, text) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    name: "X",
    Icon: FaXTwitter,
    build: (url, text) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  },
];

export function ShareSection() {
  return (
    <section id="share" className="relative w-full overflow-hidden px-5 py-20 md:px-10 md:py-28">
      <div aria-hidden className="glow-gold pointer-events-none absolute start-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 opacity-50 rtl:translate-x-1/2" />
      <Reveal className="relative mx-auto w-full max-w-4xl text-center">
        <h2 className="text-3xl font-black leading-tight text-foreground md:text-5xl">
          شارك الموقع، <span className="text-gold-gradient">وكن جزءًا من الدعم</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          حتى إن لم تستطع الدعم ماديًا، مشاركتك للصفحة تصل بها إلى من يستطيع.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Button
            variant="gold"
            size="xl"
            onClick={() => copyText(window.location.href, "تم نسخ رابط الموقع")}
          >
            <Link2 />
            نسخ الرابط
          </Button>
          {TARGETS.map(({ name, Icon, build }) => (
            <Button
              key={name}
              variant="glass"
              size="xl"
              onClick={() =>
                window.open(
                  build(window.location.href, SITE.shareText),
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              <Icon />
              <span>
                مشاركة عبر <span dir="ltr">{name}</span>
              </span>
            </Button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
