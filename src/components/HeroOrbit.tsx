"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* Coins in the order they sit on the arc in the Figma "Coin Orbit" component (left → right). */
const coins = [
  { src: "/images/coins/eos.png", name: "EOS" },
  { src: "/images/coins/shib.png", name: "Shiba Inu" },
  { src: "/images/coins/atom.png", name: "Cosmos" },
  { src: "/images/coins/eth.png", name: "Ethereum" },
  { src: "/images/coins/avax.png", name: "Avalanche" },
  { src: "/images/coins/matic.png", name: "Polygon" },
  { src: "/images/coins/usdc.png", name: "USD Coin" },
  { src: "/images/coins/btc.png", name: "Bitcoin" },
  { src: "/images/coins/sol.png", name: "Solana" },
];

/*
 * The prototype smart-animates each coin one slot along the ellipse every 4s, linearly,
 * travelling clockwise across the top. Here the coins share the upper half of the ellipse
 * (180°, one 20° slot each) and wrap at the ends, which sit below the hero's clipped edge.
 */
const ARC_START = Math.PI; // left end of the upper half (y = centre)
const SLOT = Math.PI / coins.length; // 20°
const SECONDS_PER_SLOT = 4;

export function HeroOrbit() {
  const orbitRef = useRef<HTMLDivElement>(null);
  const coinRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;

    let geo = { cx: 0, cy: 0, rx: 0, ry: 0 };
    // Start where the Figma "Default" variant starts: Avalanche near the top-left of the arc.
    let progress = 0.5;
    const measure = () => {
      // The ellipse the line draws is the single source of truth for the path.
      // Use rendered boxes (they include the CSS translate that centres the ellipse).
      const stage = orbit.parentElement;
      if (!stage) return;
      const o = orbit.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      const stroke = parseFloat(getComputedStyle(orbit).borderTopWidth) || 0;
      geo = {
        cx: o.left - s.left + o.width / 2,
        cy: o.top - s.top + o.height / 2,
        rx: o.width / 2 - stroke / 2,
        ry: o.height / 2 - stroke / 2,
      };
    };

    const place = (progress: number) => {
      coinRefs.current.forEach((el, i) => {
        if (!el) return;
        // Offset along the arc in slots, wrapped into [0, coins.length).
        const slot = (((i + progress) % coins.length) + coins.length) % coins.length;
        const angle = ARC_START + slot * SLOT; // π → 2π runs left → top → right in screen space
        const x = geo.cx + geo.rx * Math.cos(angle);
        const y = geo.cy + geo.ry * Math.sin(angle);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        el.style.visibility = "visible";
      });
    };

    measure();
    const ro = new ResizeObserver(() => {
      measure();
      place(progress);
    });
    ro.observe(orbit.parentElement ?? orbit);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    place(progress);

    let raf = 0;
    let last = 0;
    let visible = true;
    const tick = (t: number) => {
      if (last) progress += (t - last) / 1000 / SECONDS_PER_SLOT;
      last = t;
      place(progress);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (raf || reduce.matches || !visible) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(orbit.parentElement ?? orbit);

    const onMotionChange = () => (reduce.matches ? stop() : start());
    reduce.addEventListener("change", onMotionChange);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      reduce.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <>
      <div ref={orbitRef} className="orbit" />
      {coins.map((c, i) => (
        <div
          key={c.name}
          ref={(el) => {
            coinRefs.current[i] = el;
          }}
          className="coin"
        >
          <Image src={c.src} alt="" width={100} height={100} priority={i > 2 && i < 8} />
        </div>
      ))}
    </>
  );
}
