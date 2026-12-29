import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

import { handlePlaceholderClick } from "@/lib/browser-actions";
import { PLACEHOLDER_URL } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SOCIALS: { name: string; href: string; Icon: IconType }[] = [
  { name: "YouTube", href: PLACEHOLDER_URL, Icon: FaYoutube },
  { name: "TikTok", href: PLACEHOLDER_URL, Icon: FaTiktok },
  { name: "Instagram", href: PLACEHOLDER_URL, Icon: FaInstagram },
  { name: "X", href: PLACEHOLDER_URL, Icon: FaXTwitter },
  { name: "Facebook", href: PLACEHOLDER_URL, Icon: FaFacebookF },
  { name: "Telegram", href: PLACEHOLDER_URL, Icon: FaTelegram },
  { name: "WhatsApp", href: PLACEHOLDER_URL, Icon: FaWhatsapp },
];

export function Socials() {
  return (
    <section id="social" className="relative w-full px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="تابعنا"
        title="منصات التواصل"
        description="تابع الخلية التكتيكية السودانية على جميع المنصات."
      />

      <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {SOCIALS.map(({ name, href, Icon }, index) => (
          <li key={name} className="max-sm:last:col-span-2">
            <Reveal delay={index * 60}>
              <a
                href={href}
                onClick={(event) => handlePlaceholderClick(event, href)}
                className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-4 py-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-foreground/40 hover:bg-secondary"
              >
                <Icon className="size-9 text-foreground transition-transform duration-300 group-hover:scale-110" />
                <span dir="ltr" className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                  {name}
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
