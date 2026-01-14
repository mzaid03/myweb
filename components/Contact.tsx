"use client";

import { SITE } from "@/lib/data";
import { Copy, Mail } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-lg font-semibold text-white">Let’s build something real.</div>
          <div className="mt-1 text-sm text-white/70">
            Reach out for internships, collabs, or to talk full-stack + ML + systems.
          </div>
        </div>

        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          href={`mailto:${SITE.email}`}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-300/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-300/25 hover:bg-sky-500/15 md:mt-0"
        >
          <Mail className="h-4 w-4" />
          Email Me
        </motion.a>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-sky-300/10 bg-black/20 p-4 transition hover:border-sky-300/20 hover:bg-sky-500/5">
          <div className="text-xs text-white/60">Email</div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <div className="truncate text-sm text-white/90">{SITE.email}</div>
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(SITE.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
              className="rounded-xl border border-sky-300/15 bg-white/5 p-2 text-white/70 transition hover:border-sky-300/25 hover:bg-sky-500/10 hover:text-white"
              aria-label="Copy email"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
          {copied ? <div className="mt-2 text-xs text-white/60">Copied.</div> : null}
        </div>

        <div className="rounded-2xl border border-sky-300/10 bg-black/20 p-4 transition hover:border-sky-300/20 hover:bg-sky-500/5">
          <div className="text-xs text-white/60">Location</div>
          <div className="mt-1 text-sm text-white/90">{SITE.location}</div>
          <div className="mt-2 text-xs text-white/60">{SITE.phone}</div>
        </div>
      </div>
    </div>
  );
}
