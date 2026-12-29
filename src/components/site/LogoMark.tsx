import { cn } from "@/lib/utils";

/** علامة الشعار: حرف X كبير مع SD، بلون النص الحالي (أبيض على الخلفية الداكنة). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="X SD"
      className={cn("text-primary-glow", className)}
      style={{ direction: "ltr" }}
    >
      <path
        d="M19 9 L45 39 M45 9 L19 39"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="butt"
      />
      <text
        x="34"
        y="56"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Cairo, Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="12"
        letterSpacing="4"
      >
        SD
      </text>
    </svg>
  );
}
