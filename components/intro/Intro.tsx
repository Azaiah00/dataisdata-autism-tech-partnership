"use client";

// Page-load intro overlay.
// The silver monogram "draws" (outer ring strokes on) and the inner rings
// assemble, then the wordmark fades in and the whole overlay lifts away.
//
// Rules:
// - Plays only ONCE per browser session (sessionStorage flag).
// - Skippable via a button (jumps the timeline to the end).
// - Respects prefers-reduced-motion: no animation, overlay never blocks.
// - Locks scrolling (via Lenis) while playing so the reveal feels intentional.
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import RingMonogram from "@/components/brand/RingMonogram";
import Wordmark from "@/components/brand/Wordmark";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { usePrefersReducedMotion, prefersReducedMotionNow } from "@/lib/hooks";

const SESSION_KEY = "dataisdata_intro_played";

export default function Intro() {
  const reduced = usePrefersReducedMotion();
  const lenis = useLenis();
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  // Guards finish() so it only ever runs once, no matter what triggers it
  // (timeline complete, skip click, or the safety timeout below).
  const doneRef = useRef(false);

  useEffect(() => {
    // Skip entirely if already shown this session, or if motion is reduced.
    // The live check guards the first effect run when state may still be false.
    const alreadyPlayed =
      typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY);
    if (alreadyPlayed || reduced || prefersReducedMotionNow()) {
      setDone(true);
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) return;

    // Stop smooth scroll while the intro plays.
    lenis?.stop();

    const ctx = gsap.context(() => {
      // Start state: outer ring undrawn, inner rings hidden, wordmark down.
      gsap.set(".mono-draw", { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(".mono-ring", { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
      gsap.set(".intro-word", { opacity: 0, y: 16 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });

      // 1) Draw the outer silver ring.
      tl.to(".mono-draw", { strokeDashoffset: 0, duration: 1.1 })
        // 2) Assemble the inner rings with a stagger.
        .to(
          ".mono-ring",
          { opacity: 1, scale: 1, duration: 0.7, stagger: 0.08 },
          "-=0.6"
        )
        // 3) Reveal the wordmark.
        .to(".intro-word", { opacity: 1, y: 0, duration: 0.6 }, "-=0.2")
        // 4) Hold briefly, then lift the whole overlay away.
        .to(overlay, {
          opacity: 0,
          duration: 0.7,
          ease: "power2.inOut",
          delay: 0.35,
        });

      tlRef.current = tl;
    }, overlay);

    // Safety net: if anything prevents the timeline's onComplete from firing,
    // force the intro to finish so the overlay can never get stuck on screen.
    const safety = window.setTimeout(finish, 5500);

    function finish() {
      if (doneRef.current) return; // run once only
      doneRef.current = true;
      window.clearTimeout(safety);
      sessionStorage.setItem(SESSION_KEY, "1");
      lenis?.start();
      setDone(true);
    }

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
      lenis?.start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Skip: fast-forward the timeline to its end (which calls finish()).
  const handleSkip = () => {
    const tl = tlRef.current;
    if (tl) tl.progress(1);
    else {
      sessionStorage.setItem(SESSION_KEY, "1");
      lenis?.start();
      setDone(true);
    }
  };

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-graphite"
    >
      <RingMonogram size={170} />
      <div className="intro-word mt-8 text-center">
        <Wordmark height={48} priority />
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-platinum/60">
          The connector that closes the loop
        </p>
      </div>

      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 text-xs uppercase tracking-[0.25em] text-platinum/50 transition-colors hover:text-teal"
      >
        Skip
      </button>
    </div>
  );
}
