"use client";

// SCENE 6 — WHY DATAISDATA (light breather).
// Tony Wood's bio reveals line-by-line beside a large pull-quote. The monogram
// rotates subtly as the section scrolls — the connector, quietly turning.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "@/components/motion/SplitReveal";
import Monogram from "@/components/brand/Monogram";
import { TONY_BIO, PULL_QUOTE } from "@/lib/homeContent";
import { prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

export default function SceneWhy() {
  const monoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotionNow()) return;
    const mono = monoRef.current;
    if (!mono) return;

    const ctx = gsap.context(() => {
      // Scroll-linked rotation: the monogram turns as you pass through.
      gsap.to(mono, {
        rotate: 140,
        ease: "none",
        scrollTrigger: { trigger: mono, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, mono);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="bg-mist px-4 py-20 text-graphite sm:px-6 sm:py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left: bio + pull-quote. */}
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-teal">Why DataIsData</span>
          <div className="mt-6 space-y-2">
            {TONY_BIO.map((line, i) => (
              <SplitReveal
                key={i}
                as="p"
                type="lines"
                text={line}
                delay={i * 0.06}
                className="font-display text-xl leading-snug text-graphite sm:text-2xl md:text-3xl"
              />
            ))}
          </div>

          <SplitReveal
            as="blockquote"
            type="lines"
            text={PULL_QUOTE}
            className="mt-10 border-l-2 border-teal pl-4 font-display text-2xl italic leading-tight text-graphite/90 sm:mt-12 sm:pl-6 sm:text-3xl md:text-4xl"
          />
        </div>

        {/* Right: the rotating monogram. */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 scale-150 bg-[radial-gradient(circle,rgba(14,154,163,0.12),transparent_60%)]" />
            <div ref={monoRef} className="relative scale-[0.72] sm:scale-90 md:scale-100">
              <Monogram size={300} className="opacity-90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
