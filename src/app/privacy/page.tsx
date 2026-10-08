import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <article className="container prose">
      <h1>Privacy policy</h1>
      <p className="updated">Last updated 8 October 2026</p>

      <h2>What we collect</h2>
      <p>
        When you sign up we collect your name, email address and country. To verify your identity we also collect the
        documents required by financial regulation in your country.
      </p>

      <h2>How we use it</h2>
      <p>
        We use your information to run your account, keep it secure, meet our legal obligations and, if you agree,
        send you product updates. We never sell your personal data.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data at any time, subject to the records we must keep by law.{" "}
        <Link href="/contact">Contact us</Link> to make a request.
      </p>
    </article>
  );
}
