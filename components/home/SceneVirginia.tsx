"use client";

// SCENE 5 — THE VIRGINIA ADVANTAGE (dark).
// A subtle map of the three tech corridors, connected by glowing light threads
// (the same connection motif as the hero — not a data field). The threads draw
// in on enter, the hubs pulse, and the whole map tilts gently to the cursor for
// a 3D feel. Supporting cards + the stackable-funding note sit alongside.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import { CORRIDORS, VIRGINIA_CARDS, VIRGINIA_NOTE } from "@/lib/homeContent";
import { prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

// The three threads that connect the corridors (index pairs into CORRIDORS).
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 2],
];

export default function SceneVirginia() {
  const mapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotionNow()) return;
    const map = mapRef.current;
    const tilt = tiltRef.current;
    if (!map) return;

    const ctx = gsap.context(() => {
      // Threads draw in when the map enters view.
      linksRef.current.forEach((ln, i) => {
        if (!ln) return;
        const len = ln.getTotalLength();
        gsap.set(ln, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(ln, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          delay: 0.2 + i * 0.25,
          scrollTrigger: { trigger: map, start: "top 70%", once: true },
        });
      });
    }, map);

    // Gentle cursor tilt (skipped on touch via pointer check).
    const onMove = (e: PointerEvent) => {
      if (!tilt) return;
      const r = map.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      gsap.to(tilt, { rotateY: dx * 10, rotateX: -dy * 10, duration: 0.6, ease: "power2.out" });
    };
    const reset = () => tilt && gsap.to(tilt, { rotateX: 0, rotateY: 0, duration: 0.8 });
    map.addEventListener("pointermove", onMove);
    map.addEventListener("pointerleave", reset);

    return () => {
      ctx.revert();
      map.removeEventListener("pointermove", onMove);
      map.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <section id="virginia" className="relative overflow-hidden bg-graphite px-4 py-20 sm:px-6 sm:py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left: the corridor map. */}
        <div ref={mapRef} className="[perspective:1000px]">
          <span className="text-xs uppercase tracking-[0.4em] text-teal/80">The Virginia advantage</span>
          <div
            ref={tiltRef}
            className="relative mt-6 aspect-[4/3] w-full [transform-style:preserve-3d]"
          >
            {/* soft glow backdrop */}
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_60%_50%,rgba(14,154,163,0.16),transparent_65%)]" />
            <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full" fill="none">
              {/* faint landmass hint */}
              <path
                d="M18 30 C30 18 55 12 72 16 C86 20 92 34 84 46 C78 56 86 64 76 66 C60 70 40 64 30 56 C20 48 10 40 18 30 Z"
                fill="rgba(200,206,214,0.04)"
                stroke="rgba(200,206,214,0.08)"
                strokeWidth="0.4"
              />
              {/* glowing threads between corridors */}
              <g style={{ filter: "drop-shadow(0 0 3px rgba(14,154,163,0.9))" }}>
                {LINKS.map(([a, b], i) => (
                  <line
                    key={i}
                    ref={(el) => { linksRef.current[i] = el; }}
                    x1={CORRIDORS[a].x} y1={CORRIDORS[a].y * 0.75}
                    x2={CORRIDORS[b].x} y2={CORRIDORS[b].y * 0.75}
                    stroke="#0E9AA3" strokeWidth="0.7" strokeLinecap="round"
                  />
                ))}
              </g>
              {/* corridor hubs */}
              {CORRIDORS.map((c) => (
                <g key={c.name}>
                  <circle cx={c.x} cy={c.y * 0.75} r="3.4" className="animate-pulse" fill="rgba(14,154,163,0.25)" />
                  <circle cx={c.x} cy={c.y * 0.75} r="1.5" fill="#EEF1F5" />
                </g>
              ))}
            </svg>
            {/* labels (HTML so the type stays crisp) */}
            {CORRIDORS.map((c) => (
              <span
                key={c.name}
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                className="absolute max-w-[88px] -translate-x-1/2 translate-y-2 text-center text-[9px] uppercase leading-tight tracking-[0.15em] text-platinum/70 sm:max-w-none sm:translate-y-3 sm:whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]"
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Right: the cards + funding note. */}
        <div>
          <SplitReveal
            as="h2"
            type="lines"
            text="The ground is already prepared."
            className="max-w-md font-display text-hero leading-tight text-mist"
          />
          <div className="mt-8 space-y-4">
            {VIRGINIA_CARDS.map((card, i) => (
              <Reveal key={card.k} delay={i * 0.08}>
                <article className="rounded-xl border border-platinum/10 bg-charcoal/40 p-6">
                  <h3 className="font-display text-xl text-mist">{card.k}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-platinum/65">{card.v}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 rounded-xl border border-gold/30 bg-gold/5 px-5 py-4 text-sm text-gold">
              {VIRGINIA_NOTE}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
