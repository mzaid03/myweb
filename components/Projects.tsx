"use client";

import { PROJECTS } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {PROJECTS.map((p, idx) => (
        <motion.article
          key={p.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ delay: idx * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <div className="mt-1 text-xs text-white/60">{p.dates}</div>
            </div>

            <div className="flex gap-2">
              {p.links.repo ? (
                <a
                  href={p.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                  aria-label="Repository"
                >
                  <Github className="h-4 w-4" />
                </a>
              ) : null}
              {p.links.live ? (
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                  aria-label="Live site"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          <p className="mt-3 text-sm text-white/80">{p.description}</p>

          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-sky-300/10 bg-black/20 px-2.5 py-1 text-xs text-white/70 transition group-hover:border-sky-300/20 group-hover:bg-sky-500/5"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="mt-4 text-xs text-white/60">
            Tip: add repo/live links when you deploy — cards auto-show icons.
          </div>
        </motion.article>
      ))}
    </div>
  );
}
