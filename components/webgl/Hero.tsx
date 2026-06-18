"use client";

// The full-viewport cinematic hero.
// Owns the pinned ScrollTrigger timeline that scrubs a single `progress` value
// (0→1) through the connection journey, while the R3F scene reads that value
// and morphs. Headline lines reveal (split-type) as the threads connect, and
// faint cluster labels fade out as the four worlds weave together.
//
// Reduced motion / mobile: no pin, no scrub — we render one beautiful CONNECTED
// frame (the monogram lattice) with the headline shown immediately.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import MagneticButton from "@/components/ui/MagneticButton";
import { CLUSTER_LABELS } from "@/lib/heroGeometry";
import { usePrefersReducedMotion } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

// ssr:false — WebGL only runs in the browser.
const HeroScene = dynamic(() => import("@/components/webgl/HeroScene"), {
  ssr: false,
});

// Where the four faint labels sit (matches the four cluster quadrants).
// Inline positions (percent of the section) so the four faint labels sit near
// their clusters. Inline styles avoid Tailwind arbitrary-class detection issues.
const LABEL_POS: React.CSSProperties[] = [
  { left: "19%", top: "30%" },
  { right: "19%", top: "28%", textAlign: "right" },
  { left: "21%", bottom: "30%" },
  { right: "20%", bottom: "28%", textAlign: "right" },
];

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Shared scroll progress the R3F scene reads each frame.
  const progress = useRef({ value: 0 });

  const rootRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  // Decide the mode only after mount (avoids hydration mismatch).
  const isStatic = reduced || isMobile;

  useEffect(() => {
    if (!mounted) return;
    const root = rootRef.current;
    if (!root) return;

    // STATIC frame: park progress at the CONNECTED lattice, show text plainly.
    if (isStatic) {
      progress.current.value = 0.5;
      gsap.set([eyebrowRef.current, h1Ref.current, subRef.current, ctaRef.current], {
        opacity: 1,
        y: 0,
      });
      return;
    }

    // SCROLL mode: split the headline into lines for staggered reveals.
    const split = (el: HTMLElement | null) =>
      el ? new SplitType(el, { types: "lines" }) : null;
    const eyebrow = split(eyebrowRef.current);
    const h1 = split(h1Ref.current);
    const sub = split(subRef.current);
    const lines = [eyebrow?.lines, h1?.lines, sub?.lines].filter(Boolean) as HTMLElement[][];

    const ctx = gsap.context(() => {
      // Wrappers become visible; their split lines start hidden below the mask.
      gsap.set([eyebrowRef.current, h1Ref.current, subRef.current], { opacity: 1 });
      lines.forEach((set) => gsap.set(set, { yPercent: 110, opacity: 0 }));
      gsap.set(ctaRef.current, { opacity: 0, y: 24 });
      gsap.set(cueRef.current, { opacity: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=185%", // ~1.85 viewport heights of scrub
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // The whole journey: drive the scene progress 0→1 across the timeline.
      tl.to(progress.current, { value: 1, ease: "none", duration: 10 }, 0);

      // Faint cluster labels fade as the worlds start to connect.
      tl.to(".cluster-label", { opacity: 0, stagger: 0.1, duration: 1.4 }, 0.9);

      // Headline reveals, timed to the connection build.
      if (eyebrow?.lines)
        tl.to(eyebrow.lines, { yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.2 }, 1.2);
      if (h1?.lines)
        tl.to(h1.lines, { yPercent: 0, opacity: 1, stagger: 0.15, duration: 1.6 }, 3.0);
      if (sub?.lines)
        tl.to(sub.lines, { yPercent: 0, opacity: 1, stagger: 0.08, duration: 1.3 }, 5.4);

      // CTAs arrive with momentum; the scroll cue fades almost immediately.
      tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 1.1 }, 6.2);
      tl.to(cueRef.current, { opacity: 0, duration: 1.2 }, 0.6);
    }, root);

    return () => {
      ctx.revert();
      eyebrow?.revert();
      h1?.revert();
      sub?.revert();
    };
  }, [mounted, isStatic]);

  return (
    <section ref={rootRef} className="relative h-screen w-full overflow-hidden">
      {/* WebGL scene behind everything. */}
      <div className="absolute inset-0 z-0">
        {mounted && (
          <HeroScene
            progress={progress}
            quality={isMobile ? "low" : "high"}
            ambient={!reduced}
          />
        )}
      </div>

      {/* Faint labels for the four disconnected worlds (scroll mode only). */}
      {!isStatic &&
        CLUSTER_LABELS.map((label, i) => (
          <span
            key={label}
            style={LABEL_POS[i]}
            className="cluster-label pointer-events-none absolute z-[6] text-[10px] uppercase tracking-[0.3em] text-platinum/45"
          >
            {label}
          </span>
        ))}

      {/* Legibility scrim. */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(20,32,46,0.55),transparent_72%)]" />

      {/* Headline + CTAs. */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center [text-shadow:0_2px_30px_rgba(0,0,0,0.6)]">
        <p
          ref={eyebrowRef}
          className="mb-5 overflow-hidden text-xs uppercase tracking-[0.35em] text-teal opacity-0 md:text-sm"
        >
          85% of brilliant minds are locked out.
        </p>
        <h1
          ref={h1Ref}
          className="max-w-5xl overflow-hidden px-2 font-display text-display leading-[0.95] text-mist opacity-0"
        >
          We build the bridge no one else will.
        </h1>
        <p
          ref={subRef}
          className="mt-5 max-w-2xl overflow-hidden px-2 text-sm text-platinum/80 opacity-0 sm:mt-7 sm:text-base md:text-lg"
        >
          The Commonwealth Neurodiversity Innovation Consortium — Virginia&apos;s
          corporate-funded technology talent engine. Connected by DataIsData.
        </p>

        <div ref={ctaRef} className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 px-4 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:px-0">
          <MagneticButton
            href="#partner"
            className="rounded-full bg-teal px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-graphite shadow-[0_0_30px_rgba(14,154,163,0.55)] transition-shadow hover:shadow-[0_0_46px_rgba(14,154,163,0.85)] sm:px-8 sm:py-4 sm:text-sm"
          >
            Become a Founding Partner
          </MagneticButton>
          <MagneticButton
            href="#stakes"
            className="rounded-full border border-platinum/40 px-6 py-3.5 text-xs uppercase tracking-[0.15em] text-platinum transition-colors hover:border-platinum hover:text-mist sm:px-8 sm:py-4 sm:text-sm"
          >
            See the Vision
          </MagneticButton>
        </div>
      </div>

      {/* Animated scroll cue (scroll mode only). */}
      {!isStatic && (
        <div
          ref={cueRef}
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 opacity-0"
        >
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-platinum/40 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-platinum/70" />
          </span>
        </div>
      )}
    </section>
  );
}
