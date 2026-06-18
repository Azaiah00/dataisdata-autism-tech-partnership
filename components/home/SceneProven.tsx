"use client";

// SCENE 2 — PROVEN, NOT THEORETICAL (light breather).
// A pinned horizontal track: as you scroll DOWN, the program cards move
// SIDEWAYS, ending on a gold card that names the Virginia opening.
//
// Reduced motion / mobile: cards stack vertically, no pin/scrub.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROVEN, PROVEN_CLOSER } from "@/lib/homeContent";
import { usePrefersReducedMotion, useIsMobile, prefersReducedMotionNow, isMobileNow } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

export default function SceneProven() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const isStatic = reduced || mobile;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotionNow() || isMobileNow()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Distance to travel = how much wider the track is than the viewport.
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [isStatic]);

  // Mobile / reduced motion: stack cards vertically (no horizontal pin).
  if (isStatic) {
    return (
      <section id="proven" className="bg-mist px-4 py-20 text-graphite sm:px-6 sm:py-24">
        <Header />
        <div className="mx-auto mt-12 max-w-2xl space-y-8">
          {PROVEN.map((p) => (
            <ProgramCard key={p.company} {...p} />
          ))}
          <GoldCard />
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="proven" className="relative h-screen overflow-hidden bg-mist text-graphite">
      <div className="absolute left-0 right-0 top-0 z-10 px-6 pt-24 md:px-12">
        <Header />
      </div>

      {/* Horizontal track. items-center keeps cards vertically centered. */}
      <div ref={trackRef} className="flex h-screen w-max items-center gap-8 px-6 pt-24 md:px-12">
        {PROVEN.map((p) => (
          <div key={p.company} className="w-[78vw] shrink-0 sm:w-[60vw] md:w-[34vw]">
            <ProgramCard {...p} />
          </div>
        ))}
        <div className="w-[80vw] shrink-0 sm:w-[64vw] md:w-[40vw]">
          <GoldCard />
        </div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <div className="mx-auto max-w-6xl">
      <span className="text-[10px] uppercase tracking-[0.35em] text-teal sm:text-xs sm:tracking-[0.4em]">
        Proven, not theoretical
      </span>
      <h2 className="mt-3 max-w-2xl font-display text-hero leading-tight text-graphite">
        The model already works. Just not here yet.
      </h2>
    </div>
  );
}

function ProgramCard({
  company,
  program,
  points,
}: {
  company: string;
  program: string;
  points: readonly string[];
}) {
  return (
    <article className="flex min-h-[320px] flex-col rounded-2xl border border-graphite/10 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(20,32,46,0.4)] sm:min-h-0 sm:h-auto sm:p-8 md:p-10">
      <h3 className="font-display text-4xl text-graphite sm:text-5xl">{company}</h3>
      <p className="mt-2 text-sm uppercase tracking-[0.15em] text-teal">{program}</p>
      <ul className="mt-8 space-y-4">
        {points.map((pt) => (
          <li key={pt} className="flex items-start gap-3 text-graphite/75">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function GoldCard() {
  return (
    <article className="flex min-h-[280px] flex-col justify-center rounded-2xl bg-gradient-to-br from-gold to-[#c9921f] p-6 text-graphite shadow-[0_24px_70px_-28px_rgba(224,168,46,0.7)] sm:p-10">
      <span className="text-[10px] uppercase tracking-[0.25em] text-graphite/70 sm:text-xs sm:tracking-[0.3em]">The opening</span>
      <p className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-5xl">{PROVEN_CLOSER}</p>
    </article>
  );
}
