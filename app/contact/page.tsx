import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Let's Talk About Growing Your Business",
  description:
    "Contact WebAmp for a free consultation on websites, CRM and AI automation for your clinic or contracting business.",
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
