import type { MouseEvent } from "react";
import { toast } from "sonner";

import { PLACEHOLDER_URL } from "./site-config";

export async function copyText(text: string, successMessage: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
  } catch {
    toast.error("تعذّر النسخ، انسخ يدويًا من فضلك");
  }
}

/** يمنع القفز لأعلى الصفحة للروابط المؤقتة ويُعلم الزائر أنها ستُحدّث. */
export function handlePlaceholderClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (href !== PLACEHOLDER_URL) return;
  event.preventDefault();
  toast("سيتم تحديث الرابط قريبًا");
}
