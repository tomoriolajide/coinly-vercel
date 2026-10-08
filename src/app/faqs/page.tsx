import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqTabs } from "@/components/FaqTabs";
import { faqGroups } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about Coinly accounts, payments, fees, security and support.",
};

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    ),
  };

  return (
    <>
      <section className="faq-hero" aria-labelledby="faq-title">
        <p className="eyebrow">FAQs</p>
        <h1 id="faq-title" className="display">
          Find answers to common questions
        </h1>
        <div className="faq-hero__arc" aria-hidden="true" />
      </section>

      <section className="container" aria-label="Questions">
        <FaqTabs groups={faqGroups} />
      </section>

      <div style={{ marginTop: "clamp(64px, 8vw, 96px)" }}>
        <CtaBanner
          headingLevel="h2"
          titleClassName="cta__heading"
          before={
            <div className="cta__faces" aria-hidden="true">
              <Image src="/images/avatars/a1.png" alt="" width={48} height={48} />
              <Image src="/images/avatars/a2.png" alt="" width={56} height={56} />
              <Image src="/images/avatars/a3.png" alt="" width={48} height={48} />
            </div>
          }
          title="Still have questions?"
          body="Can't find the answer you're looking for? Please chat to our friendly team."
          action={
            <Link href="/contact" className="btn btn--light">
              Get in touch
            </Link>
          }
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
