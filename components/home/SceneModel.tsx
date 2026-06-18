"use client";

// SCENE 3 — THE MODEL (dark).
// The Innovation-as-a-Service flow drawn as a 4-step path: an SVG connector
// line draws itself on scroll, and each numbered node pops as the line reaches
// it. Step text reveals beneath. Closes on the "hand you the keys" tagline.
//
// Reduced motion: the line is shown fully drawn, nodes visible, text shown.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import { MODEL_STEPS, MODEL_SUBHEAD, MODEL_TAGLINE } from "@/lib/homeContent";
import { prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

// Node x-centers in the 1000-wide viewBox = 12.5/37.5/62.5/87.5% — these line
// up with an equal 4-column grid below, so nodes sit above their text.
const NODES_X = [125, 375, 625, 875];

export default function SceneModel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotionNow()) return;
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const ctx = gsap.context(() => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(nodesRef.current, { scale: 0, transformOrigin: "center", autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 70%", scrub: 1 },
      });
      // The line draws across the whole timeline.
      tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      // Each node pops as the draw passes its position.
      nodesRef.current.forEach((node, i) => {
        tl.to(node, { scale: 1, autoAlpha: 1, duration: 0.12, ease: "back.out(2)" }, i * 0.25);
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  const reduced = prefersReducedMotionNow();

  return (
    <section id="model" className="bg-graphite px-4 py-20 sm:px-6 sm:py-28 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-teal/80">The Model</span>
        <SplitReveal
          as="h2"
          type="lines"
          text="One engine. Four moves."
          className="mx-auto mt-3 max-w-3xl font-display text-hero text-mist"
        />
        <p className="mx-auto mt-5 max-w-2xl text-platinum/65">{MODEL_SUBHEAD}</p>
      </div>

      <div ref={wrapRef} className="mx-auto mt-16 max-w-6xl">
        {/* The self-drawing connector + numbered nodes (desktop). */}
        <svg
          viewBox="0 0 1000 120"
          className="hidden h-[120px] w-full md:block"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d="M125 60 L875 60"
            stroke="#0E9AA3"
            strokeWidth="2"
            strokeLinecap="round"
            style={reduced ? undefined : { strokeDashoffset: 0 }}
          />
          {MODEL_STEPS.map((step, i) => (
            <g key={step.n} ref={(el) => { nodesRef.current[i] = el; }}>
              <circle cx={NODES_X[i]} cy={60} r="26" fill="#14202E" stroke="#0E9AA3" strokeWidth="2" />
              <text
                x={NODES_X[i]}
                y={60}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-display"
                fill="#EEF1F5"
                fontSize="26"
              >
                {step.n}
              </text>
            </g>
          ))}
        </svg>

        {/* Step text — aligned beneath each node on desktop, stacked on mobile. */}
        <div className="mt-8 grid gap-10 md:grid-cols-4 md:gap-6">
          {MODEL_STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="text-center">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-teal/50 font-display text-teal md:hidden">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-2xl text-mist md:mt-0">{step.k}</h3>
              <p className="mt-2 text-sm leading-relaxed text-platinum/60">{step.v}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <SplitReveal
        as="p"
        type="lines"
        text={MODEL_TAGLINE}
        className="mx-auto mt-16 max-w-3xl text-center font-display text-2xl leading-snug text-platinum sm:mt-20 sm:max-w-3xl sm:text-3xl md:text-4xl"
      />
    </section>
  );
}
