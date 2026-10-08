import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { HeroOrbit } from "@/components/HeroOrbit";
import { FileCheckIcon, ShieldIcon, TrendUpIcon, ZapIcon } from "@/components/Icons";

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
          <HeroOrbit />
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
        <svg className="app-band__ring" viewBox="0 0 740 590" fill="none" aria-hidden="true">
          <path
            opacity="0.5"
            d="M528 -466C423.572 -466 321.488 -435.033 234.659 -377.016C147.83 -318.999 80.1549 -236.536 40.1919 -140.057C0.228825 -43.5775 -10.2274 62.5856 10.1456 165.008C30.5186 267.43 80.8058 361.51 154.648 435.352C228.49 509.194 322.571 559.481 424.992 579.854C527.414 600.228 633.578 589.771 730.057 549.808C826.536 509.845 908.999 442.17 967.016 355.341C1025.03 268.512 1056 166.428 1056 61.9999C1056 -78.0344 1000.37 -212.333 901.352 -311.352C802.333 -410.372 668.034 -466 528 -466ZM702.231 216.511C542.889 396.286 335.712 472.79 239.41 387.496C143.107 302.201 194.585 87.2634 353.769 -92.5116C512.953 -272.287 720.526 -348.869 816.749 -263.496C912.972 -178.122 861.97 36.7364 702.627 216.511H702.231Z"
            fill="url(#app-ring-fade)"
          />
          <defs>
            <linearGradient id="app-ring-fade" x1="409.5" y1="-500" x2="1468" y2="281" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="app-band__copy reveal">
          <h2 id="app-title">Send and receive coins on the app</h2>
          <p>With the mobile app you can now send and receive coins from your friends. Swap coins at a very low cost.</p>
        </div>

        <div className="app-band__phones">
          <Image
            className="app-band__sent"
            src="/images/phone-sent.webp"
            alt="Coinly app confirming a transfer: your transaction has been sent"
            width={1334}
            height={1230}
            sizes="(max-width: 760px) 77vw, 44vw"
          />
          <Image
            className="app-band__home"
            src="/images/phone-home.webp"
            alt="Coinly app home screen with a $419,990 balance and the market list"
            width={1210}
            height={1230}
            sizes="(max-width: 760px) 70vw, 40vw"
          />
          <svg className="app-band__fade" viewBox="0 0 922 569" fill="none" aria-hidden="true">
            <defs>
              <filter id="app-fade-blur" x="0" y="0" width="922" height="569" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="62" />
              </filter>
            </defs>
            <ellipse cx="461" cy="284.5" rx="337" ry="160.5" fill="#0174E5" filter="url(#app-fade-blur)" />
          </svg>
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
        variant="landing"
        title="Set your money in motion"
        action={
          <Link href="/get-started" className="cta__btn">
            Get Started
          </Link>
        }
      />
    </>
  );
}
