import Link from "next/link";
import { DESIGN_SYSTEM_URL, designSystemLinks, footerColumns, socials } from "@/lib/site";
import { Logo } from "./Logo";
import { ArrowUpRightIcon, FigmaIcon, InstagramIcon, LinkedInIcon, XIcon } from "./Icons";

const socialIcons = { instagram: InstagramIcon, x: XIcon, linkedin: LinkedInIcon };

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <Link href="/get-started" className="btn">
            Get the app
          </Link>
          <div className="site-footer__cols">
            {footerColumns.map((col) => (
              <div className="site-footer__col" key={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="site-footer__col">
              <h2>Design system</h2>
              <ul>
                {designSystemLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                      <ArrowUpRightIcon size={14} />
                      <span className="sr-only">(opens Figma in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__brand">
          <Logo tone="brand" className="logo" />
          <div className="socials">
            {socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a key={s.icon} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <section className="ds-card" aria-labelledby="ds-title">
        <div className="ds-card__mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div>
          <p className="ds-card__eyebrow">Built with</p>
          <h2 id="ds-title" className="ds-card__title">
            The Coinly Design System
          </h2>
          <p className="ds-card__desc">The foundations, components and patterns this website is built from.</p>
        </div>
        <a className="btn btn--light btn--sm" href={DESIGN_SYSTEM_URL} target="_blank" rel="noopener noreferrer">
          <FigmaIcon size={18} />
          View in Figma
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </section>

      <div className="site-footer__legal">
        <p>© {2026} Coinly Technologies. Crypto assets are volatile; only invest what you can afford to lose.</p>
        <nav aria-label="Legal">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <a href={DESIGN_SYSTEM_URL} target="_blank" rel="noopener noreferrer">
            Design system
          </a>
        </nav>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">
        <Logo tone="brand" title="" />
      </div>
    </footer>
  );
}
