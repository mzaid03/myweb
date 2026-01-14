"use client";

import { NAV, SITE } from "@/lib/data";
import { smoothScrollTo } from "@/lib/utils";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "top");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting) setActive(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0.01 }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

export default function Navbar() {
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="rounded-2xl border border-sky-300/15 bg-black/40 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-sky-300/25">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <button
              onClick={() => smoothScrollTo("top")}
              className="group inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm font-semibold text-white/90 transition hover:text-white"
            >
              <span className="h-2 w-2 rounded-full bg-sky-300/70 transition group-hover:scale-110" />
              {SITE.name}
            </button>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV.map((item) => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => smoothScrollTo(item.id)}
                    className="relative rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl bg-sky-500/15"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-sky-300/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                href="/Mohammed_Zaid_Resume_.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Resume</span>
              </a>
              <a
                className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
                href={`mailto:${SITE.email}`}
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
