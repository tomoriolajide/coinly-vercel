import type { Metadata } from "next";
import { SignupForm } from "@/components/forms";
import { CheckCircleIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Get started",
  description: "Create your free Coinly account and start sending coins in minutes.",
};

const perks = [
  "Free to open, with no monthly fees",
  "Send to other Coinly users instantly and for free",
  "Insured custody and multi-factor security",
  "Up to $5,000 available to trade instantly",
];

export default function GetStartedPage() {
  return (
    <div className="container form-page">
      <div className="form-page__intro">
        <p className="eyebrow" style={{ color: "var(--text-brand)" }}>
          Get started
        </p>
        <h1 className="h2">Open your free Coinly account</h1>
        <p className="lead muted">
          Tell us a little about yourself and we&apos;ll send you a link to download the app and verify your identity.
        </p>
        <ul className="checklist">
          {perks.map((p) => (
            <li key={p}>
              <CheckCircleIcon size={22} />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="form-card">
        <h2>Create your account</h2>
        <p>It takes less than two minutes.</p>
        <SignupForm />
      </div>
    </div>
  );
}
