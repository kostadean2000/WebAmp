import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Let's Grow Your Business",
  description:
    "Contact WebAmp about Google Business Profile optimization, local SEO, website design or AI automation for your local business.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact WebAmp" },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  );
}
