import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" }, robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>Who we are</h2>
        <p>{site.legalName} (&ldquo;WebAmp&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates this website. Contact: {site.contact.email}.</p>
      </section>
      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>Information you submit through our forms: name, business name, email, phone, website, industry and details about your request.</li>
          <li>Basic technical and usage data collected by our hosting and analytics providers. [List the analytics tools you use.]</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>To respond to your request, provide and improve our services, and — where you&apos;ve agreed — send relevant communications. We do not sell your personal information.</p>
      </section>
      <section>
        <h2>Service providers</h2>
        <p>We share data only with providers that help us operate, such as hosting, email delivery and CRM tools. [List providers.]</p>
      </section>
      <section>
        <h2>SMS communications</h2>
        <p>[If you send SMS: describe consent, message frequency, &ldquo;Reply STOP to opt out&rdquo; and &ldquo;HELP for help&rdquo;, and that consent is not shared with third parties for marketing.]</p>
      </section>
      <section>
        <h2>Your rights & retention</h2>
        <p>[Describe retention periods and how users can access, correct or delete their data, including any rights under applicable state or international laws.]</p>
      </section>
    </LegalPage>
  );
}
