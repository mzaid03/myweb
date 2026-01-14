"use client";

import { EXPERIENCE } from "@/lib/data";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <div className="grid gap-4">
      {EXPERIENCE.map((e, idx) => (
        <motion.div
          key={e.org + e.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ delay: idx * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-lg font-semibold text-white">{e.title}</div>
              <div className="text-sm text-white/70">
                {e.org} • {e.location}
              </div>
            </div>
            <div className="text-xs text-white/60">{e.dates}</div>
          </div>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/80">
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
