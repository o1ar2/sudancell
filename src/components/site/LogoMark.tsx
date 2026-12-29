import logoAsset from "@/assets/logo-white.png.asset.json";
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
      src={logoAsset.url}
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
