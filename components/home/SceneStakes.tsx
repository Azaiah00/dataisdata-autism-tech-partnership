"use client";

// SCENE 1 — THE STAKES (dark, pinned).
// The section pins and a scrubbed timeline brings each giant stat in one at a
// time: it counts up as it enters, holds, then gives way to the next. The
// scene closes with the "mismatch is the opportunity" line sweeping in.
//
// Reduced motion / mobile: no pin — the stats simply stack and the numbers
// show their final value.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Counter from "@/components/motion/Counter";
import { STAKES, STAKES_CLOSER } from "@/lib/homeContent";
import { usePrefersReducedMotion, useIsMobile, prefersReducedMotionNow, isMobileNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

export default function SceneStakes() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const isStatic = reduced || mobile;
  const sectionRef = useRef<HTMLElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const numsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const closerRef = useRef<HTMLDivElement>(null);

  const fmt = (i: number, v: number) => {
    const s = STAKES[i];
    return `${s.prefix ?? ""}${Math.round(v)}${s.suffix ?? ""}`;
  };

  useEffect(() => {
    if (prefersReducedMotionNow() || isMobileNow()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const layers = layersRef.current;
      // Everything starts hidden; the timeline reveals each in turn.
      gsap.set(layers, { autoAlpha: 0, y: 60 });
      gsap.set(closerRef.current, { autoAlpha: 0, y: 60 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=520%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      STAKES.forEach((stat, i) => {
        const proxy = { val: 0 };
        const numEl = numsRef.current[i];
        tl.fromTo(
          layers[i],
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }
        );
        // Count up as it enters (scrubbing back counts down — very tactile).
        tl.to(
          proxy,
          {
            val: stat.num,
            duration: 0.5,
            ease: "power1.out",
            onUpdate: () => {
              if (numEl) numEl.textContent = fmt(i, proxy.val);
            },
          },
          "<"
        );
        // Hold, then lift away (the last stat exits straight into the closer).
        tl.to(layers[i], { autoAlpha: 0, y: -60, duration: 0.4, ease: "power2.in" }, "+=0.5");
      });

      // Closing line sweeps in and stays.
      tl.fromTo(
        closerRef.current,
        { autoAlpha: 0, y: 60 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "+=0.1"
      );
      tl.to({}, { duration: 0.4 }); // small tail so the closer dwells on screen
    }, section);

    return () => ctx.revert();
  }, [isStatic]);

  // Mobile / reduced motion: stacked stats with final numbers (no pin/scrub).
  if (isStatic) {
    return (
      <section id="stakes" className="bg-graphite px-4 py-20 sm:px-6 sm:py-24">
        <span className="mb-10 block text-center text-xs uppercase tracking-[0.4em] text-teal/70">
          The Stakes
        </span>
        <div className="mx-auto max-w-4xl space-y-16 text-center sm:space-y-20">
          {STAKES.map((s, i) => (
            <div key={i}>
              <Counter
                to={s.num}
                prefix={s.prefix ?? ""}
                suffix={s.suffix ?? ""}
                className="font-display text-display text-silver"
              />
              <p className="mx-auto mt-4 max-w-xl text-base text-platinum/70 sm:text-lg">{s.caption}</p>
            </div>
          ))}
          <p className="mx-auto max-w-2xl px-2 font-display text-hero leading-tight text-mist">{STAKES_CLOSER}</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="stakes" className="relative h-screen overflow-hidden bg-graphite">
      <span className="absolute left-1/2 top-[12%] z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.35em] text-teal/70 sm:text-xs sm:tracking-[0.4em]">
        The Stakes
      </span>

      {/* Stacked stat layers — only one is visible at a time. */}
      <div className="absolute inset-0">
        {STAKES.map((s, i) => (
          <div
            key={i}
            ref={(el) => { layersRef.current[i] = el; }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <span
              ref={(el) => { numsRef.current[i] = el; }}
              className="font-display text-silver [font-size:clamp(3.5rem,22vw,16rem)] leading-none"
            >
              {s.prefix ?? ""}0{s.suffix ?? ""}
            </span>
            <p className="mt-4 max-w-xl px-2 text-base text-platinum/75 sm:mt-6 sm:text-lg md:text-xl">{s.caption}</p>
          </div>
        ))}

        {/* Closing line. */}
        <div
          ref={closerRef}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <p className="mx-auto max-w-3xl px-4 text-center font-display text-hero leading-tight text-mist sm:px-6">
            The mismatch is the opportunity.{" "}
            <span className="text-teal">
              The company that builds the bridge in Virginia owns the pipeline.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
