"use client";

import { SKILLS } from "@/lib/data";
import { motion } from "framer-motion";

function Pill({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-sky-300/10 bg-white/5 px-3 py-1 text-xs text-white/80 transition hover:border-sky-300/25 hover:bg-sky-500/10">
      {text}
    </span>
  );
}

export default function Skills() {
  const groups = [
    { title: "Languages", items: SKILLS.languages },
    { title: "Frameworks / Tech", items: SKILLS.frameworks },
    { title: "Cloud / DevOps", items: SKILLS.cloud },
    { title: "Databases", items: SKILLS.db },
    { title: "Practices", items: SKILLS.practices },
    { title: "Certifications", items: SKILLS.certs },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((g, idx) => (
        <motion.div
          key={g.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ delay: idx * 0.04, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]"
        >
          <div className="text-sm font-semibold text-white">{g.title}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.items.map((it) => (
              <Pill key={it} text={it} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
