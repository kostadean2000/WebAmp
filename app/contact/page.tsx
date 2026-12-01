import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Contact — Book a Free Strategy Call or Growth Audit",
  description:
    "Request a free website audit, business growth assessment or strategy call with WebAmp. Tell us about your business and we'll recommend the highest-impact next steps.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection headingLevel="h1" />
      <FAQ />
    </div>
  );
}
