"use client";

// Global smooth-scroll engine.
// This wires Lenis (smooth scroll) into GSAP's ticker so that Lenis and
// ScrollTrigger share ONE animation loop and stay perfectly in sync.
//
// Why a shared loop? If Lenis and ScrollTrigger each ran their own RAF,
// pinned panels and parallax would jitter. Driving Lenis from gsap.ticker
// fixes that and is the GreenSock-recommended pattern.
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion, prefersReducedMotionNow } from "@/lib/hooks";

// Register the plugin once (safe to call multiple times).
gsap.registerPlugin(ScrollTrigger);

// Context exposes the live Lenis instance so other parts of the app
// (e.g. the intro overlay) can stop/start scrolling.
const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Reduced motion: skip smooth easing entirely. Native scroll only.
    // We still refresh ScrollTrigger so reveal triggers still fire.
    // Live check guards the first effect run (state may still be false).
    if (reduced || prefersReducedMotionNow()) {
      ScrollTrigger.refresh();
      return;
    }

    // Create the Lenis instance with a premium, slightly heavy feel.
    const lenisInstance = new Lenis({
      duration: 1.1, // higher = smoother / heavier glide
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
    });
    lenisRef.current = lenisInstance;
    setLenis(lenisInstance);

    // Whenever Lenis scrolls, tell ScrollTrigger to update.
    lenisInstance.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (one shared RAF loop).
    const tick = (time: number) => {
      // gsap.ticker uses seconds; Lenis.raf expects milliseconds.
      lenisInstance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    // Disable lag smoothing so fast scroll stays responsive.
    gsap.ticker.lagSmoothing(0);

    // IMPORTANT: recompute every ScrollTrigger's start/end AFTER the page has
    // actually finished laying out. Triggers are created by many child
    // components on mount, but the layout keeps shifting as web fonts load,
    // the <Image> logos decode, and the dynamically-imported WebGL hero mounts.
    // Without a refresh, those triggers keep their stale (wrong) positions and
    // simply never fire — pins don't pin and scrubs don't scrub. A few
    // staggered refreshes catch each of those late layout changes.
    const refresh = () => ScrollTrigger.refresh();
    const timers = [
      setTimeout(refresh, 200),
      setTimeout(refresh, 600),
      setTimeout(refresh, 1500),
    ];
    window.addEventListener("load", refresh);
    // Fonts change text height → every section height → every trigger position.
    if (document.fonts?.ready) document.fonts.ready.then(refresh);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenisInstance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
