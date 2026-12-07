import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Let's Talk About Growing Your Business",
  description:
    "Tell WebAmp about your business and goals. Request a free consultation about websites, CRM, AI automation, appointment booking, reviews or local SEO.",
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
