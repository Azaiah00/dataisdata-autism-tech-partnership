"use client";

// Thin progress bar pinned to the very top of the viewport.
// It fills left-to-right in a platinum -> teal gradient as the page scrolls.
// Uses framer-motion (a small UI micro-interaction, per our stack rules).
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  // useScroll tracks the document scroll (Lenis scrolls the window natively,
  // so this stays accurate while smooth scrolling is active).
  const { scrollYProgress } = useScroll();

  // A light spring removes the last bit of jitter for a polished feel.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      // origin-left so the bar grows from the left edge.
      className="fixed left-0 top-0 z-[9998] h-[3px] w-full origin-left bg-progress-grad"
    />
  );
}
