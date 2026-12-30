export const PRESET_AMOUNTS = [5, 10, 25, 50, 100] as const;

/**
 * المبلغ النهائي: المبلغ الجاهز المختار، وإلا المبلغ المخصص إن كان رقمًا صالحًا (1$ فأكثر).
 */
export function resolveAmount(preset: number | null, custom: string): number | null {
  if (preset !== null) return preset;
  const trimmed = custom.trim();
  if (trimmed === "") return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 1) return null;
  return Math.round(value * 100) / 100;
}

/** رابط التبرع مع المبلغ في معامل amount عند توفره. */
export function paypalDonateUrl(baseUrl: string, amount: number | null): string {
  if (amount === null) return baseUrl;
  const url = new URL(baseUrl);
  url.searchParams.set("amount", String(amount));
  return url.toString();
}
