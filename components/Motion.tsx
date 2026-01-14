"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 25, mass: 0.2 });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left bg-white/80"
      style={{ scaleX }}
    />
  );
}

export function AmbientBackground() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  const common =
    "pointer-events-none absolute h-[520px] w-[520px] rounded-full blur-3xl mix-blend-screen";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className={`${common} -left-40 -top-44 bg-sky-500/20`}
        animate={{ x: [0, 55, 0], y: [0, 35, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`${common} -right-48 top-24 bg-blue-500/16`}
        animate={{ x: [0, -65, 0], y: [0, 28, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`${common} left-1/2 top-[62%] -translate-x-1/2 bg-cyan-400/12`}
        animate={{ x: [0, 30, 0], y: [0, -28, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function ScrollToTopFab() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-50 rounded-2xl border border-sky-300/15 bg-black/40 px-4 py-3 text-sm font-semibold text-white/85 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
      initial={false}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
    >
      Top
    </motion.button>
  );
}
