import blueNileLogo from "@/assets/bank-bluenile-mashreq.png.asset.json";
import faisalLogo from "@/assets/bank-faisal.png.asset.json";
import bokLogo from "@/assets/bank-khartoum.png.asset.json";
import nileLogo from "@/assets/bank-nile.png.asset.json";
import omdurmanLogo from "@/assets/bank-omdurman.png.asset.json";
import myCashyLogo from "@/assets/wallet-mycashy.png.asset.json";

// كل القيم هنا مؤقتة (placeholders) وتُحدّث لاحقًا من مكان واحد.
export const PLACEHOLDER_URL = "#";

export const SITE = {
  nameAr: "الخلية التكتيكية السودانية",
  nameEn: "Sudanese Tactical Cell",
  email: "info@sudanesetacticalcell.cv",
  shareText: "ادعم الخلية التكتيكية السودانية | Sudanese Tactical Cell",
  paypalUrl: PLACEHOLDER_URL,
} as const;

export type SocialId =
  | "facebook"
  | "youtube"
  | "tiktok"
  | "x"
  | "instagram"
  | "telegram"
  | "whatsapp";

/** الروابط المؤقتة تبقى PLACEHOLDER_URL حتى يرسل المالك الرابط الحقيقي. */
export const SOCIALS: Record<SocialId, { name: string; caption: string; href: string }> = {
  facebook: { name: "Facebook", caption: "+100K", href: PLACEHOLDER_URL },
  youtube: {
    name: "YouTube",
    caption: "@SudaneseTacticalCell",
    href: "https://www.youtube.com/@SudaneseTacticalCell",
  },
  tiktok: { name: "TikTok", caption: "+40K", href: PLACEHOLDER_URL },
  x: { name: "X", caption: "@o1ar4", href: "https://x.com/o1ar4" },
  instagram: {
    name: "Instagram",
    caption: "@sudanesetacticalcell",
    href: "https://www.instagram.com/sudanesetacticalcell",
  },
  telegram: { name: "Telegram", caption: "@o1ar2", href: "https://t.me/o1ar2" },
  whatsapp: { name: "WhatsApp", caption: "قناة واتساب", href: PLACEHOLDER_URL },
};

export const STATS = [
  { value: "+1,200", label: "داعم" },
  { value: "+35", label: "دولة" },
  { value: "7", label: "قنوات بنكية" },
] as const;

export const PLACEHOLDER_ACCOUNT = "0000000000";

export type SupportChannel = {
  nameAr: string;
  nameEn: string;
  /** صورة الشعار الرسمي؛ عند غيابها تُعرض شارة أحرف باسم الجهة. */
  logoUrl?: string;
  badge: string;
  accountName: string;
  accountNumber: string;
};

const channel = (
  nameAr: string,
  nameEn: string,
  badge: string,
  logoUrl?: string,
): SupportChannel => ({
  nameAr,
  nameEn,
  badge,
  ...(logoUrl ? { logoUrl } : {}),
  accountName: SITE.nameAr,
  accountNumber: PLACEHOLDER_ACCOUNT,
});

export const BANKS: SupportChannel[] = [
  channel("بنك الخرطوم (بنكك)", "Bank of Khartoum", "BOK", bokLogo.url),
  channel("بنك فيصل الإسلامي", "Faisal Islamic Bank", "FIB", faisalLogo.url),
  channel("بنك النيل", "Bank of Nile", "BN", nileLogo.url),
  channel("بنك أم درمان الوطني", "Omdurman National Bank", "ONB", omdurmanLogo.url),
  channel("بنك النيل الأزرق المشرق", "Blue Nile Mashreq Bank", "BNMB", blueNileLogo.url),
  channel("ماي كاشي", "MyCashy", "MC", myCashyLogo.url),
  channel("بيبان", "BIBAN", "BIBAN"),
];

export const FAQS = [
  {
    q: "كيف أدعم؟",
    a: "اختر الطريقة الأنسب لك: الدعم عبر PayPal باختيار أحد المبالغ الجاهزة أو كتابة مبلغ مخصص، أو التحويل المباشر إلى أحد الحسابات البنكية السودانية الموضّحة في الصفحة بنسخ رقم الحساب من البطاقة.",
  },
  {
    q: "هل الدعم آمن؟",
    a: "نعم. الدفع عبر PayPal يتم داخل منصة PayPal نفسها ولا نطّلع على بيانات بطاقتك، والتحويلات البنكية تتم من تطبيق بنكك مباشرة. تأكّد دائمًا أنك تستخدم الروابط والأرقام المنشورة في هذه الصفحة فقط.",
  },
  {
    q: "كيف أرسل إشعار التحويل؟",
    a: "بعد إتمام التحويل، احتفظ بصورة الإشعار وأرسلها إلى بريدنا info@sudanesetacticalcell.cv أو عبر إحدى منصات التواصل الرسمية، مع ذكر اسمك إن رغبت في أن نشكرك.",
  },
  {
    q: "هل يمكن الدعم من خارج السودان؟",
    a: "بالتأكيد. PayPal هو الخيار الأنسب للداعمين خارج السودان ويقبل الدفع من معظم الدول، بينما تناسب القنوات البنكية السودانية الداعمين داخل السودان.",
  },
] as const;
