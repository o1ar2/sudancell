import { SOCIALS, type SocialId } from "@/lib/site-config";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SOCIAL_ICONS } from "./social-icons";

const ORDER: SocialId[] = ["youtube", "tiktok", "instagram", "x", "facebook", "telegram", "messenger"];

export function Socials() {
  return (
    <section id="social" className="relative w-full px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="تابعنا"
        title="منصات التواصل"
        description="تابع الخلية التكتيكية السودانية على جميع المنصات."
      />

      <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {ORDER.map((id, index) => {
          const { name, handle, followers, href } = SOCIALS[id];
          const Icon = SOCIAL_ICONS[id];
          return (
          <li key={id} className="max-sm:last:col-span-2">
            <Reveal delay={index * 60}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-4 py-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-foreground/40 hover:bg-secondary"
              >
                <Icon className="size-9 text-foreground transition-transform duration-300 group-hover:scale-110" />
                <span dir="ltr" className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                  {name}
                </span>
                <span dir="ltr" className="-mx-3 -mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">
                  <span className="block">{handle}</span>
                  <span className="block min-h-[1lh] font-bold text-foreground">{followers}</span>
                </span>
              </a>
            </Reveal>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
