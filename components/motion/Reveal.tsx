"use client";

// Reveal: fades + lifts its children into place when they scroll into view.
// Use it for non-text blocks (cards, images, groups) — text uses <SplitReveal>.
//
// Flash-free: the element starts hidden via an inline style (so server and
// client HTML match), then the effect animates it in. Reduced motion: we just
// show it immediately, no animation.
import { useEffect, useRef, type ReactNode, type ElementType, type Ref } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  y?: number; // how far it lifts (px)
  delay?: number;
  duration?: number;
  start?: string; // ScrollTrigger start position
};

export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
  y = 40,
  delay = 0,
  duration = 1,
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion: reveal instantly, skip the animation.
    if (prefersReducedMotionNow()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start, once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [y, delay, duration, start]);

  return (
    <Tag
      ref={ref as Ref<HTMLElement>}
      // Start hidden + lifted; the effect tweens these to visible.
      style={{ opacity: 0, transform: `translateY(${y}px)` }}
      className={className}
    >
      {children}
    </Tag>
  );
}
