import logoUrl from "@/assets/logo-white.png";
import { cn } from "@/lib/utils";

/** الشعار الأبيض الأصلي كما رفعه المالك، يُعرض كاملًا دون قصّ أو تلوين. */
export function LogoMark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={logoUrl}
      alt="شعار الخلية التكتيكية السودانية"
      width={900}
      height={900}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("object-contain", className)}
    />
  );
}
