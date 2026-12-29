import { createFileRoute } from "@tanstack/react-router";

import { Banks } from "@/components/site/Banks";
import { Faq } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { PayPalSupport } from "@/components/site/PayPalSupport";
import { ShareSection } from "@/components/site/ShareSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SocialStrip } from "@/components/site/SocialStrip";
import { Socials } from "@/components/site/Socials";

const TITLE = "ادعم الخلية التكتيكية السودانية | Sudanese Tactical Cell";
const DESCRIPTION =
  "ادعم الخلية التكتيكية السودانية عبر PayPal أو عبر سبع قنوات بنكية سودانية، وتابعنا على منصات التواصل.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <SiteHeader />
      <main>
        <SocialStrip />
        <Hero />
        <PayPalSupport />
        <Banks />
        <Socials />
        <Faq />
        <ShareSection />
      </main>
      <SiteFooter />
    </div>
  );
}
