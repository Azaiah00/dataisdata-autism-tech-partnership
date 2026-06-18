"use client";

// Animated number that counts up when it scrolls into view.
// Reduced motion: shows the final value immediately (no count animation).
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion, prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

type CounterProps = {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export default function Counter({
  to,
  from = 0,
  duration = 2,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: CounterProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  // Format helper keeps the displayed value consistent (thousands + decimals).
  const format = (n: number) =>
    `${prefix}${n.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion: just print the final number (no count animation).
    if (reduced || prefersReducedMotionNow()) {
      el.textContent = format(to);
      return;
    }

    // Tween a plain object and write the value on each frame.
    const obj = { val: from };
    const tween = gsap.to(obj, {
      val: to,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = format(obj.val);
      },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, to, from, duration]);

  // Always render the starting value initially so the server HTML and the
  // first client render match (no hydration mismatch). The effect above writes
  // the final value — instantly for reduced motion, or animated otherwise.
  return (
    <span ref={ref} className={className}>
      {format(from)}
    </span>
  );
}
