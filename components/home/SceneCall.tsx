"use client";

// SCENE 7 — THE CALL (dark, climactic).
// The hero's connection motif returns: a bridge of light (an arc of linked
// nodes with a gold keystone) blooms in as the scene enters. Three lines land
// one after another, then the giant magnetic founding-partner CTA.
//
// We evoke the bridge with SVG + glow rather than a second WebGL canvas, to
// keep the page at 60fps (one R3F context — the hero — is plenty).
import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { CALL_LINES } from "@/lib/homeContent";
import { prefersReducedMotionNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

// Build an upward bridge arc of nodes (parabola) across a 1000×360 viewBox.
function useBridge() {
  return useMemo(() => {
    const count = 15;
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = 60 + t * 880;
      const norm = (x - 500) / 440; // -1..1
      const y = 300 - 180 * (1 - norm * norm); // apex (y=120) at center
      pts.push({ x, y });
    }
    const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
    return { pts, d, keystone: pts[Math.floor(count / 2)] };
  }, []);
}

export default function SceneCall() {
  const { pts, d, keystone } = useBridge();
  const sceneRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(SVGCircleElement | null)[]>([]);
  const bloomRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (prefersReducedMotionNow()) return;
    const scene = sceneRef.current;
    const path = pathRef.current;
    if (!scene || !path) return;

    const ctx = gsap.context(() => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(nodesRef.current, { scale: 0, transformOrigin: "center", autoAlpha: 0 });
      gsap.set(bloomRef.current, { scale: 0.6, autoAlpha: 0 });
      gsap.set(keyRef.current, { scale: 0, transformOrigin: "center", autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: scene, start: "top 65%", once: true },
      });
      tl.to(bloomRef.current, { scale: 1, autoAlpha: 1, duration: 1.4, ease: "power2.out" }, 0)
        .to(path, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" }, 0.1)
        .to(nodesRef.current, { scale: 1, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, 0.4)
        .to(keyRef.current, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(3)" }, 1.4);
    }, scene);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      id="partner"
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-graphite px-4 py-24 sm:min-h-screen sm:px-6 sm:py-28"
    >
      {/* Bloom of light behind everything. */}
      <div
        ref={bloomRef}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(14,154,163,0.22),transparent_60%)]"
      />

      {/* The bridge of light. */}
      <svg
        viewBox="0 0 1000 360"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh] w-full opacity-90 sm:h-[60vh]"
        fill="none"
        aria-hidden="true"
      >
        <g style={{ filter: "drop-shadow(0 0 4px rgba(14,154,163,0.8))" }}>
          <path ref={pathRef} d={d} stroke="#0E9AA3" strokeWidth="1.6" strokeLinecap="round" />
          {pts.map((p, i) => (
            <circle
              key={i}
              ref={(el) => { nodesRef.current[i] = el; }}
              cx={p.x} cy={p.y} r="3.5" fill="#EEF1F5"
            />
          ))}
        </g>
        {/* gold keystone at the apex */}
        <g style={{ filter: "drop-shadow(0 0 8px rgba(224,168,46,0.9))" }}>
          <circle ref={keyRef} cx={keystone.x} cy={keystone.y} r="7" fill="#E0A82E" />
        </g>
      </svg>

      {/* Foreground: the three-beat call + CTA. */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-6">
        <div className="space-y-1 sm:space-y-2">
          {CALL_LINES.map((line, i) => (
            <SplitReveal
              key={i}
              as="p"
              type="lines"
              text={line}
              delay={i * 0.12}
              className="font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-tight text-mist"
            />
          ))}
        </div>

        <Reveal delay={0.3} className="mt-8 w-full sm:mt-12 sm:w-auto">
          <MagneticButton
            href="mailto:info@dataisdata.com"
            strength={0.5}
            className="w-full rounded-full bg-teal px-8 py-5 text-sm uppercase tracking-[0.15em] text-graphite shadow-[0_0_40px_rgba(14,154,163,0.6)] transition-shadow hover:shadow-[0_0_64px_rgba(14,154,163,0.95)] sm:w-auto sm:px-12 sm:py-6 sm:text-base"
          >
            Become a Founding Partner
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
