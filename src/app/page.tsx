import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { FileCheckIcon, ShieldIcon, TrendUpIcon, ZapIcon } from "@/components/Icons";

/* Coins sit on the orbit arc; positions are % of the hero stage (from the Figma hero). */
const coins = [
  { src: "/images/coins/eth.png", alt: "Ethereum", left: "6%", top: "64%", hideSm: true },
  { src: "/images/coins/avax.png", alt: "Avalanche", left: "23%", top: "40%" },
  { src: "/images/coins/matic.png", alt: "Polygon", left: "43%", top: "24%", hideSm: true },
  { src: "/images/coins/usdc.png", alt: "USD Coin", left: "69%", top: "36%" },
  { src: "/images/coins/btc.png", alt: "Bitcoin", left: "87%", top: "56%", hideSm: true },
];

const services = [
  {
    icon: ZapIcon,
    title: "Up to $5,000 instantly",
    body: "Sign up and start trading in just minutes. Our streamlined registration makes it quick to get started, and instant deposits let you buy crypto immediately, so you never wait for funding to clear.",
  },
  {
    icon: TrendUpIcon,
    title: "Stay on top of the market",
    body: "Real-time insights for top coins, right in the app. Price alerts help you decide quickly without being glued to your phone. Stay informed on market shifts, new listings and expert analysis, all in one place.",
  },
];

const values = [
  {
    icon: ShieldIcon,
    title: "Insured and protected",
    body: "Insurance held by our custodial partners protects your crypto against crime like hacks or theft. Our partners hold over $200M in cold-storage coverage, and we use state-of-the-art encryption and multi-factor authentication to keep your funds secure.",
  },
  {
    icon: FileCheckIcon,
    title: "Compliant all the way",
    body: "We built our platform with regulatory guidance from day one. We work with regulators so our app reduces risk for crypto wherever possible, holding to strict compliance standards and industry best practice.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="panel hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="display hero__title">
          Send Your Coins Without Hassle
        </h1>
        <p className="lead hero__sub">
          With Coinly, true borderless payments are possible. We make it easier to send, receive and stack those coins
          in mere seconds.
        </p>
        <div className="hero__actions">
          <Link href="/get-started" className="btn btn--light btn--lg">
            Get Started <span className="btn__aside">· It&apos;s free</span>
          </Link>
        </div>

        <div className="hero__stage" aria-hidden="true">
          <div className="hero__glow" />
          <div className="orbit" />
          {coins.map((c) => (
            <Image
              key={c.alt}
              src={c.src}
              alt=""
              width={100}
              height={100}
              className={c.hideSm ? "coin coin--hide-sm" : "coin"}
              style={{ left: c.left, top: c.top }}
              priority
            />
          ))}
          <div className="phone">
            <div className="phone__inner">
              <div className="phone__screen">
                <Image
                  src="/images/screen-verify.png"
                  alt=""
                  width={740}
                  height={786}
                  sizes="(max-width: 760px) 80vw, 370px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coins we trade */}
      <section className="marquee" aria-labelledby="trade-title">
        <h2 id="trade-title" className="marquee__label">
          Coins we trade at Coinly
        </h2>
        <div className="marquee__track">
          <div className="marquee__row">
            <Image
              src="/images/exchanges.png"
              alt="Pentagon, BNB Chain, KuCoin, HXT, 1inch and Dexscreener"
              width={2954}
              height={160}
            />
            <Image src="/images/exchanges.png" alt="" width={2954} height={160} aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section container" aria-labelledby="services-title">
        <div className="section-head reveal">
          <h2 id="services-title" className="h2">
            Our Services
          </h2>
          <p className="lead section-head__copy muted">
            At Coinly, we believe everyone should have access to the world of cryptocurrency. Whether you&apos;re a
            beginner or a seasoned trader, our intuitive platform makes buying, selling and managing your crypto assets
            as easy as possible.
          </p>
        </div>
        <div className="feature-grid">
          {services.map(({ icon: Icon, title, body }) => (
            <article key={title} className="feature-card reveal">
              <div className="feature-card__icon">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* App */}
      <section id="app" className="app-band" aria-labelledby="app-title">
        <div className="app-band__ring" aria-hidden="true" />
        <div className="container">
          <div className="app-band__copy reveal">
            <h2 id="app-title" className="h2">
              Send and receive coins on the app
            </h2>
            <p className="lead">
              With the mobile app you can send and receive coins from your friends, and swap coins at a very low cost.
            </p>
            <div className="app-band__actions">
              <Link href="/get-started" className="btn btn--light">
                Get the app
              </Link>
            </div>
          </div>
          <div className="app-band__phones">
            <Image
              src="/images/app-sent.png"
              alt="Coinly app showing a successful transfer: your transaction has been sent"
              width={1001}
              height={923}
              sizes="(max-width: 900px) 50vw, 640px"
            />
            <Image
              src="/images/app-home.png"
              alt="Coinly app home screen with a $419,990 balance and market list"
              width={908}
              height={923}
              sizes="(max-width: 900px) 50vw, 600px"
            />
          </div>
        </div>
      </section>

      {/* Safety */}
      <section id="security" className="safe" aria-labelledby="safe-title">
        <Image src="/images/safe.png" alt="" fill sizes="100vw" className="safe__bg" />
        <div className="container safe__copy reveal">
          <h2 id="safe-title" className="h2">
            With Coinly You Get To Keep Your Coin Safe
          </h2>
          <ul className="safe__list">
            <li>
              <strong>Self-custodial wallets</strong>
              <p>
                We believe the future is self-custodial. We allow you to take complete ownership of your funds for
                ultimate security.
              </p>
            </li>
            <li>
              <strong>Keep your coins safe</strong>
              <p>We offer a range of backup options to help you recover your account if you lose access to your passcode.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="section container" aria-labelledby="values-title">
        <div className="section-head reveal">
          <h2 id="values-title" className="h2">
            Our Value To You
          </h2>
        </div>
        <div className="feature-grid">
          {values.map(({ icon: Icon, title, body }) => (
            <article key={title} className="feature-card reveal">
              <div className="feature-card__icon">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Set Your Money In Motion"
        action={
          <Link href="/get-started" className="btn btn--light btn--lg">
            Get Started
          </Link>
        }
      />
    </>
  );
}
