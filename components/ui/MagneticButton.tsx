"use client";

// A button (or link) with a magnetic pull: as the cursor approaches, the
// element eases toward the pointer, then springs back on leave.
// This pairs with the custom cursor for the "cursor + button attract" feel.
//
// Disabled on touch devices and when reduced motion is requested.
import { useRef, type ReactNode, type MouseEvent, type Ref } from "react";
import { gsap } from "gsap";
import { useIsTouch, usePrefersReducedMotion } from "@/lib/hooks";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string; // render an <a> when provided, else a <button>
  onClick?: () => void;
  className?: string;
  strength?: number; // how far it moves toward the cursor (px-ish)
};

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.4,
}: MagneticButtonProps) {
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  // One ref reused for either element type; cast at the call site below.
  const ref = useRef<HTMLElement>(null);

  // Eased setters created lazily so SSR stays clean.
  const xTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const yTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  const enabled = !isTouch && !reduced;

  const ensureTweens = () => {
    if (!ref.current) return;
    if (!xTo.current) xTo.current = gsap.quickTo(ref.current, "x", { duration: 0.5, ease: "elastic.out(1, 0.3)" });
    if (!yTo.current) yTo.current = gsap.quickTo(ref.current, "y", { duration: 0.5, ease: "elastic.out(1, 0.3)" });
  };

  const handleMove = (e: MouseEvent) => {
    if (!enabled || !ref.current) return;
    ensureTweens();
    const rect = ref.current.getBoundingClientRect();
    // Distance from the element's center, scaled by strength.
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    xTo.current?.(relX * strength);
    yTo.current?.(relY * strength);
  };

  const handleLeave = () => {
    if (!enabled) return;
    ensureTweens();
    // Spring back to origin.
    xTo.current?.(0);
    yTo.current?.(0);
  };

  const classes = `inline-flex items-center justify-center gap-2 will-change-transform ${className}`;

  // Shared interaction props (ref added per-element with a cast, since the
  // same ref serves both an <a> and a <button>).
  const interactive = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    "data-cursor": "hover" as const,
    className: classes,
  };

  if (href) {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} href={href} onClick={onClick} {...interactive}>
        {children}
      </a>
    );
  }
  return (
      <button ref={ref as Ref<HTMLButtonElement>} type="button" onClick={onClick} {...interactive}>
      {children}
    </button>
  );
}
