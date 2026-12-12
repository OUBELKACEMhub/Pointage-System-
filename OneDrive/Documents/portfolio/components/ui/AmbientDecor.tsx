"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function AmbientDecor() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      setPointer({ x: event.clientX, y: event.clientY });
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Top scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-violet-500"
      />

      {/* Subtle ambient mouse spotlight */}
      {!prefersReducedMotion && pointer ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${pointer.x}px ${pointer.y}px, rgba(99, 102, 241, 0.065), transparent 65%)`,
          }}
        />
      ) : null}
    </>
  );
}
