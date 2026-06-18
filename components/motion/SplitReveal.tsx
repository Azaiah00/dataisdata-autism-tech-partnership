"use client";

// Reveals text by line / word / char as it scrolls into view.
// Uses split-type to break the text into spans, then GSAP + ScrollTrigger
// to stagger them up into place.
//
// Reduced motion: we skip the split + animation and just show the text.
import { useEffect, useRef, type ElementType, type Ref } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { usePrefersReducedMotion } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

type SplitRevealProps = {
  text: string;
  as?: ElementType; // h1, h2, p, etc.
  className?: string;
  type?: "lines" | "words" | "chars"; // granularity of the reveal
  stagger?: number;
  delay?: number;
};

export default function SplitReveal({
  text,
  as: Tag = "div",
  className = "",
  type = "lines",
  stagger = 0.08,
  delay = 0,
}: SplitRevealProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced || !ref.current) return;
    // Belt-and-suspenders: also check the live media query so we never split
    // the DOM when reduced motion is on (prevents a revert/React race).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;

    // Split the text into the requested unit(s).
    const split = new SplitType(el, {
      types: type === "chars" ? "words,chars" : type,
    });
    const targets =
      type === "chars" ? split.chars : type === "words" ? split.words : split.lines;
    if (!targets) return;

    // Animate the units up + fade in, triggered when the element enters view.
    const tween = gsap.from(targets, {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      ease: "power4.out",
      stagger,
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 85%", // begin a bit before fully on screen
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      // revert() restores the original markup. Wrap in try/catch because in
      // React Strict Mode (dev) the double mount/unmount can leave SplitType's
      // node references stale, which would otherwise throw on removeChild.
      try {
        split.revert();
      } catch {
        /* node already detached — safe to ignore */
      }
    };
  }, [reduced, type, stagger, delay, text]);

  return (
    // overflow-hidden clips the units while they slide up from below.
    <Tag ref={ref as Ref<HTMLElement>} className={`block overflow-hidden ${className}`}>
      {text}
    </Tag>
  );
}
