import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" }, robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <section>
        <h2>Agreement</h2>
        <p>These terms govern your use of this website and any services provided by {site.legalName}. [Clarify whether client engagements are governed by a separate service agreement.]</p>
      </section>
      <section>
        <h2>Subscriptions & billing</h2>
        <p>[Define billing cycle, setup fees, minimum term, payment methods, late payments and third-party usage fees.]</p>
      </section>
      <section>
        <h2>Cancellation</h2>
        <p>[Define notice period, how to cancel, and what happens to the website, domain, content and data after cancellation.]</p>
      </section>
      <section>
        <h2>Ownership & intellectual property</h2>
        <p>[Define ownership of the domain, content, design, code and third-party licenses.]</p>
      </section>
      <section>
        <h2>Limitation of liability</h2>
        <p>[Standard limitation of liability and disclaimer language — attorney to provide.]</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Questions about these terms: {site.contact.email}.</p>
      </section>
    </LegalPage>
  );
}
