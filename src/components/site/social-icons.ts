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

import type { SocialId } from "@/lib/site-config";

export const SOCIAL_ICONS: Record<SocialId, IconType> = {
  facebook: FaFacebookF,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  x: FaXTwitter,
  instagram: FaInstagram,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
};
