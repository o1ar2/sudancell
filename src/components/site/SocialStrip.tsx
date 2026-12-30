import { cn } from "@/lib/utils";
import { SOCIALS, type SocialId } from "@/lib/site-config";

import { SOCIAL_ICONS } from "./social-icons";

const ORDER: SocialId[] = ["facebook", "youtube", "tiktok", "x", "instagram", "telegram", "messenger"];

/** شريط أفقي واحد لأيقونات التواصل داخل القسم الرئيسي تحت نص الوصف، يُمرَّر أفقيًا على الجوال. */
export function SocialStrip({ className }: { className?: string }) {
  return (
    <nav
      aria-label="حسابات التواصل"
      className={cn(
        "w-fit max-w-full overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-md",
        className,
      )}
    >
      <div className="scrollbar-none w-full overflow-x-auto overscroll-x-contain">
        <ul className="mx-auto flex w-max items-stretch px-2">
          {ORDER.map((id) => {
            const { name, handle, followers, href } = SOCIALS[id];
            const Icon = SOCIAL_ICONS[id];
            return (
              <li key={id} className="shrink-0">
                <a
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 min-w-20 flex-col items-center justify-center gap-1.5 px-4 py-2.5 transition-colors hover:bg-secondary md:px-5"
                >
                  <Icon className="size-5 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span
                    dir="ltr"
                    className="text-[11px] leading-none font-medium whitespace-nowrap text-muted-foreground group-hover:text-foreground md:text-xs"
                  >
                    {followers ? `${handle} · ${followers}` : handle}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
