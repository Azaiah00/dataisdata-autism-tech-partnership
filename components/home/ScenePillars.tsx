"use client";

// SCENE 4 — WHAT PARTNERS GET (light breather).
// Four pillar cards, each with an icon. Cards reveal on enter and drift at
// slightly different parallax speeds for depth (nothing just "appears").
import { Bot, GraduationCap, Briefcase, Handshake, type LucideIcon } from "lucide-react";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import { PILLARS } from "@/lib/homeContent";

// Map the data's icon key → a lucide icon component.
const ICONS: Record<string, LucideIcon> = {
  bot: Bot,
  grad: GraduationCap,
  briefcase: Briefcase,
  handshake: Handshake,
};

// Subtly different drift speeds give the grid depth.
const SPEEDS = [12, 24, 16, 28];

export default function ScenePillars() {
  return (
    <section id="partners" className="bg-mist px-4 py-20 text-graphite sm:px-6 sm:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <span className="text-xs uppercase tracking-[0.4em] text-teal">What partners get</span>
        <SplitReveal
          as="h2"
          type="lines"
          text="Not a pledge. An operating system for hiring."
          className="mt-3 max-w-3xl font-display text-hero leading-tight text-graphite"
        />

        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon] ?? Bot;
            return (
              <Reveal key={p.k} delay={i * 0.08}>
                <Parallax speed={SPEEDS[i]}>
                  <article className="h-full rounded-2xl border border-graphite/10 bg-white p-6 shadow-[0_20px_60px_-36px_rgba(20,32,46,0.45)] sm:p-8">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                      <Icon size={24} />
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-graphite">{p.k}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite/65">{p.v}</p>
                  </article>
                </Parallax>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
