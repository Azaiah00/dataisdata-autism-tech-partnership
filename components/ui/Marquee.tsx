"use client";

// Seamless horizontal marquee. Renders the content twice and slides the track
// by exactly half its width, then loops — so the motion looks continuous.
// Reduced motion: the track is rendered static (no scrolling).
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@/lib/hooks";

type MarqueeProps = {
  children: ReactNode;
  speed?: number; // seconds for one full loop
  reverse?: boolean;
  className?: string;
};

export default function Marquee({
  children,
  speed = 24,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !trackRef.current) return;
    // Slide from 0 to -50% (or the reverse) and repeat forever.
    const tween = gsap.fromTo(
      trackRef.current,
      { xPercent: reverse ? -50 : 0 },
      {
        xPercent: reverse ? 0 : -50,
        duration: speed,
        ease: "none",
        repeat: -1,
      }
    );
    return () => {
      tween.kill();
    };
  }, [reduced, speed, reverse]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max flex-nowrap">
        {/* Two identical copies create the seamless wrap. */}
        <div className="flex flex-nowrap">{children}</div>
        <div className="flex flex-nowrap" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
