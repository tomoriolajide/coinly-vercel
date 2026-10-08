import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { BookIcon, VideoIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About us",
  description: "We change the way your money moves. Meet the team building Coinly and read our latest news.",
};

const articles = [
  {
    title: "Coinly acquires Bitski to accelerate crypto adoption",
    date: "2022-02-12",
    image: "/images/articles/bitski.png",
    kind: "Read",
  },
  {
    title: "Solana now trading on the live app with liquid staking",
    date: "2022-05-12",
    image: "/images/articles/solana.png",
    kind: "Video",
  },
  {
    title: "Security at Coinly",
    date: "2022-02-12",
    image: "/images/articles/security.png",
    kind: "Read",
  },
] as const;

const team = [
  { name: "Denis Attaway", role: "Chief Executive Officer", photo: "/images/team/denis.jpg" },
  { name: "Tom Cairney", role: "Head of Technology", photo: "/images/team/tom.jpg" },
  { name: "Felicia Downs", role: "Compliance Executive", photo: "/images/team/felicia.jpg" },
  { name: "Deborah White", role: "Operations Specialist", photo: "/images/team/deborah.jpg" },
  { name: "Elizabeth Keen", role: "Head of Security", photo: "/images/team/elizabeth.jpg" },
  { name: "Nicholas Bremer", role: "Head of Finance", photo: "/images/team/nicholas.jpg" },
];

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function AboutPage() {
  return (
    <>
      <section className="panel about-hero" aria-labelledby="about-title">
        <div className="about-hero__rings" aria-hidden="true" />
        <p className="eyebrow">About us</p>
        <h1 id="about-title" className="display">
          We change the way your money moves.
        </h1>
        <p className="lead">
          We started by providing smart, simple investing without the high fees and account minimums of traditional
          investment management. We invest your money in a globally diversified portfolio of low-cost index funds, and
          our technology helps you earn the best possible return while optimising your tax bill.
        </p>
      </section>

      <section id="articles" className="section container" aria-labelledby="articles-title">
        <div className="section-head reveal">
          <h2 id="articles-title" className="h2">
            Featured Articles
          </h2>
        </div>
        <div className="cards-3">
          {articles.map((a) => {
            const KindIcon = a.kind === "Video" ? VideoIcon : BookIcon;
            return (
              <article key={a.title} className="article reveal">
                <div className="article__media" style={{ backgroundImage: `url(${a.image})` }} role="presentation" />
                <div className="article__body">
                  <h3 className="article__title">{a.title}</h3>
                  <time className="article__date" dateTime={a.date}>
                    {fmt.format(new Date(a.date))}
                  </time>
                  <span className="chip">
                    <KindIcon size={16} />
                    {a.kind}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section container" aria-labelledby="team-title" style={{ paddingTop: 0 }}>
        <div className="reveal" style={{ marginBottom: 32 }}>
          <h2 id="team-title" className="h2" style={{ maxWidth: "9ch" }}>
            Meet The Team
          </h2>
          <p className="muted" style={{ marginTop: 12 }}>
            …doing the best work
          </p>
        </div>
        <ul className="cards-3" style={{ listStyle: "none", margin: 0, padding: 0, rowGap: 40 }}>
          {team.map((m) => (
            <li key={m.name} className="team-card reveal">
              <figure>
                <Image src={m.photo} alt={`Portrait of ${m.name}`} width={650} height={579} sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 430px" />
                <figcaption>
                  <strong>{m.name}</strong>
                  <span>{m.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner
        title="We Are Hiring"
        body="We're looking for people who want to make money move freely. Tell us what you'd build."
        action={
          <Link href="/contact" className="btn btn--light btn--lg">
            Join us
          </Link>
        }
      />
    </>
  );
}
