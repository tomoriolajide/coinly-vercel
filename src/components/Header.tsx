"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon } from "./Icons";

/** Pages whose first section is a blue hero panel the header sits on top of. */
const OVERLAY_ROUTES = new Set(["/", "/about"]);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const overlay = OVERLAY_ROUTES.has(pathname);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={overlay ? "site-header" : "site-header site-header--solid"}>
      <div className="site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="Coinly home">
          <Logo />
        </Link>

        <nav className="site-nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/get-started" className="btn btn--light btn--sm site-header__cta">
          Get Started
        </Link>

        <button
          type="button"
          className="site-header__menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile" hidden={!open}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
        <Link href="/get-started" className="btn">
          Get Started
        </Link>
      </nav>
    </header>
  );
}
