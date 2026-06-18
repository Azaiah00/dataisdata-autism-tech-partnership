// Home page: a GSAP/ScrollTrigger-choreographed narrative.
// The full-viewport hero opens, then seven "scenes" carry the story —
// alternating dark and light for rhythm — toward the founding-partner call.
// DataIsData stays the quiet connector; the initiative + the talent lead.
import Hero from "@/components/webgl/Hero";
import SceneStakes from "@/components/home/SceneStakes";
import SceneProven from "@/components/home/SceneProven";
import SceneModel from "@/components/home/SceneModel";
import ScenePillars from "@/components/home/ScenePillars";
import SceneVirginia from "@/components/home/SceneVirginia";
import SceneWhy from "@/components/home/SceneWhy";
import SceneCall from "@/components/home/SceneCall";

export default function Home() {
  return (
    <>
      {/* HERO — the cinematic connection journey (self-contained). */}
      <Hero />

      {/* 1 · THE STAKES (dark, pinned counters) */}
      <SceneStakes />

      {/* 2 · PROVEN, NOT THEORETICAL (light, horizontal track) */}
      <SceneProven />

      {/* 3 · THE MODEL (dark, self-drawing IaaS path) */}
      <SceneModel />

      {/* 4 · WHAT PARTNERS GET (light, pillar cards) */}
      <ScenePillars />

      {/* 5 · THE VIRGINIA ADVANTAGE (dark, corridor map) */}
      <SceneVirginia />

      {/* 6 · WHY DATAISDATA (light, founder + pull-quote) */}
      <SceneWhy />

      {/* 7 · THE CALL (dark, bridge bloom + founding CTA) */}
      <SceneCall />
    </>
  );
}
