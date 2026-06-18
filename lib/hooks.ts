"use client";

// Small shared hooks for accessibility + device-aware behavior.
import { useEffect, useState } from "react";

// Returns true when the user has asked the OS to reduce motion.
// We use this everywhere to fall back to static / instant states.
// Synchronous read of the OS reduced-motion setting (client only).
// Use this INSIDE effects to decide whether to run motion code, so we never
// set up animations on a reduced-motion device — even on the first effect run
// when the React state may still be the SSR-safe default of `false`.
export function prefersReducedMotionNow(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function usePrefersReducedMotion(): boolean {
  // IMPORTANT: start as `false` so the first client render matches the server
  // HTML (avoids hydration errors). We correct it after mount; components that
  // run motion in effects also call prefersReducedMotionNow() to be safe.
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    // Keep it in sync if the user changes the setting at runtime.
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

// Synchronous mobile check (client only). Matches the 768px Tailwind `md` breakpoint.
export function isMobileNow(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches
  );
}

// Returns true on viewports ≤768px. Used to swap pinned scroll scenes for
// stacked mobile layouts (better UX + performance on phones).
export function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setMobile(mq.matches);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return mobile;
}

// Returns true on touch / coarse-pointer devices (phones, tablets).
// Used to disable the custom cursor and magnetic effects.
export function useIsTouch(): boolean {
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    // "hover: none" or "pointer: coarse" reliably flags touch devices.
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    setTouch(mq.matches);
    const onChange = () => setTouch(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return touch;
}
