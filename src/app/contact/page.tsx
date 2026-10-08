import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with the Coinly team about your account, payments, careers or partnerships.",
};

export default function ContactPage() {
  return (
    <div className="container form-page">
      <div className="form-page__intro">
        <p className="eyebrow" style={{ color: "var(--text-brand)" }}>
          Contact
        </p>
        <h1 className="h2">Talk to our friendly team</h1>
        <p className="lead muted">
          Questions about your account, a payment, or joining the team? Send us a message and we&apos;ll get back to
          you, usually within the hour.
        </p>
        <p className="muted" style={{ marginTop: 24 }}>
          Looking for a quick answer? Try the <Link href="/faqs" style={{ color: "var(--text-brand)", textDecoration: "underline" }}>FAQs</Link>.
        </p>
      </div>

      <div className="form-card">
        <h2>Send a message</h2>
        <p>All fields are required.</p>
        <ContactForm />
      </div>
    </div>
  );
}
