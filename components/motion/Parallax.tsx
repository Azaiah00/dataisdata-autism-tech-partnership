"use client";

// Parallax: gently shifts its children up/down as the section scrolls past,
// creating depth. `speed` is the total vertical travel in % of the element's
// own height (positive = moves down slower / lags; tune per layer).
//
// Reduced motion: no movement at all.
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotionNow, isMobileNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  speed?: number; // total yPercent travel across the scroll window
};

export default function Parallax({
  children,
  className = "",
  speed = 18,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotionNow() || isMobileNow()) return;

    const tween = gsap.fromTo(
      el,
      { yPercent: -speed / 2 },
      {
        yPercent: speed / 2,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
