import blueNileLogo from "@/assets/bank-bluenile-mashreq.png.asset.json";
import faisalLogo from "@/assets/bank-faisal.png.asset.json";
import bokLogo from "@/assets/bank-khartoum.png.asset.json";
import nileLogo from "@/assets/bank-nile.png.asset.json";
import omdurmanLogo from "@/assets/bank-omdurman.png.asset.json";
import myCashyLogo from "@/assets/wallet-mycashy.png.asset.json";

// كل محتوى الموقع القابل للتعديل يُحدّث من هنا.
export const SITE = {
  nameAr: "الخلية التكتيكية السودانية",
  nameEn: "Sudanese Tactical Cell",
  email: "info@sudanesetacticalcell.cv",
  shareText: "ادعم الخلية التكتيكية السودانية | Sudanese Tactical Cell",
  paypalUrl: "https://www.paypal.com/ncp/payment/LKVWDLZ7WPM8W",
} as const;

export type SocialId =
  | "facebook"
  | "youtube"
  | "tiktok"
  | "x"
  | "instagram"
  | "telegram"
  | "messenger";

type SocialAccount = {
  name: string;
  handle: string;
  /** يُعرض فقط للمنصات التي أرسل المالك عدد متابعيها. */
  followers?: string;
  href: string;
};

export const SOCIALS: Record<SocialId, SocialAccount> = {
  facebook: {
    name: "Facebook",
    handle: "@o1ar2",
    followers: "+100K",
    href: "https://facebook.com/o1ar2",
  },
  youtube: {
    name: "YouTube",
    handle: "@SudaneseTacticalCell",
    href: "https://youtube.com/@SudaneseTacticalCell",
  },
  tiktok: {
    name: "TikTok",
    handle: "@o1ar2",
    followers: "+40K",
    href: "https://tiktok.com/@o1ar2",
  },
  x: { name: "X", handle: "@o1ar4", href: "https://x.com/o1ar4" },
  instagram: {
    name: "Instagram",
    handle: "@sudanesetacticalcell",
    href: "https://instagram.com/sudanesetacticalcell",
  },
  telegram: { name: "Telegram", handle: "@o1ar2", href: "https://t.me/o1ar2" },
  messenger: { name: "Messenger", handle: "@o1ar2", href: "https://m.me/o1ar2" },
};

export const STATS = [
  { value: "+100K", label: "متابع على Facebook" },
  { value: "+40K", label: "متابع على TikTok" },
  { value: "7", label: "قنوات بنكية" },
] as const;

export type SupportChannel = {
  nameAr: string;
  nameEn: string;
  /** صورة الشعار الرسمي؛ عند غيابها تُعرض شارة أحرف باسم الجهة. */
  logoUrl?: string;
  badge: string;
  accountName: string;
  /** نص لا رقم، للحفاظ على الأصفار البادئة. */
  accountNumber: string;
};

const channel = (
  nameAr: string,
  nameEn: string,
  accountNumber: string,
  badge: string,
  logoUrl?: string,
): SupportChannel => ({
  nameAr,
  nameEn,
  badge,
  ...(logoUrl ? { logoUrl } : {}),
  accountName: SITE.nameAr,
  accountNumber,
});

export const BANKS: SupportChannel[] = [
  channel("بنك الخرطوم (بنكك)", "Bank of Khartoum", "3779554", "BOK", bokLogo.url),
  channel("بنك فيصل الإسلامي", "Faisal Islamic Bank", "51455024", "FIB", faisalLogo.url),
  channel("بنك النيل", "Bank of Nile", "16954", "BN", nileLogo.url),
  channel("بنك أم درمان الوطني", "Omdurman National Bank", "0927546", "ONB", omdurmanLogo.url),
  channel("بنك النيل الأزرق المشرق", "Blue Nile Mashreq Bank", "69192227", "BNMB", blueNileLogo.url),
  channel("ماي كاشي", "MyCashy", "400011653", "MC", myCashyLogo.url),
  channel("بيبان", "BIBAN", "07040001165398", "BIBAN"),
];

export const FAQS = [
  {
    q: "كيف أدعم؟",
    a: "اختر الطريقة الأنسب لك: الدعم عبر PayPal واختيار المبلغ في صفحة PayPal نفسها، أو التحويل المباشر إلى أحد الحسابات البنكية السودانية الموضّحة في الصفحة بنسخ رقم الحساب من البطاقة.",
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
