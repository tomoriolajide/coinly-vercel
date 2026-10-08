import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code">404</p>
      <h1 className="h2">This page went off-chain</h1>
      <p className="lead muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </section>
  );
}
