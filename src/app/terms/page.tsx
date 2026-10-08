import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <article className="container prose">
      <h1>Terms of use</h1>
      <p className="updated">Last updated 8 October 2026</p>

      <h2>1. Who we are</h2>
      <p>
        Coinly Technologies (&ldquo;Coinly&rdquo;, &ldquo;we&rdquo;) provides an app and website for buying, holding,
        sending and receiving crypto assets. By creating an account you agree to these terms.
      </p>

      <h2>2. Your account</h2>
      <p>
        You must be 18 or older and complete identity verification before you can transact. Keep your passcode and
        devices secure, and tell us straight away if you think your account has been compromised.
      </p>

      <h2>3. Crypto assets carry risk</h2>
      <p>
        Prices can move sharply and you could lose some or all of the money you put in. Coinly does not give investment
        advice, and nothing on this site is a recommendation to buy or sell.
      </p>

      <h2>4. Fees</h2>
      <p>
        Fees are shown before you confirm every transaction. See the <Link href="/faqs">FAQs</Link> for the current fee
        schedule.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions about these terms? <Link href="/contact">Get in touch</Link>.
      </p>
    </article>
  );
}
