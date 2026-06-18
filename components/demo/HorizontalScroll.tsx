"use client";

// Pinned horizontal panels showing the engagement process:
// discovery → requirements → proof of concept → scale.
// Each step is a brokered connection point — inertia giving way to momentum.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Monogram from "@/components/brand/Monogram";
import { PROCESS_STEPS } from "@/lib/brand";
import { usePrefersReducedMotion, prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || prefersReducedMotionNow()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -100 * (PROCESS_STEPS.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + track.scrollWidth,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <div className="space-y-12 px-6 py-24">
        {PROCESS_STEPS.map((p) => (
          <Panel key={p.k} k={p.k} v={p.v} />
        ))}
      </div>
    );
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div ref={trackRef} className="flex h-screen w-max flex-nowrap">
        {PROCESS_STEPS.map((p) => (
          <div
            key={p.k}
            className="flex h-screen w-screen shrink-0 items-center justify-center px-6"
          >
            <Panel k={p.k} v={p.v} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Panel({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex max-w-2xl flex-col items-center text-center">
      <Monogram size={88} className="mb-8 opacity-80" />
      <h3 className="font-display text-display text-silver">{k}</h3>
      <p className="mt-4 text-lg text-platinum/70">{v}</p>
    </div>
  );
}
