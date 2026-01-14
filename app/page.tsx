"use client";

import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { AmbientBackground, ScrollProgressBar, ScrollToTopFab } from "@/components/Motion";
import { EDUCATION, SITE } from "@/lib/data";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Page() {
  const reduceMotion = useReducedMotion();

  return (
    <main id="top" className="bg-tech relative min-h-screen overflow-hidden">
      <AmbientBackground />
      <ScrollProgressBar />
      <ScrollToTopFab />
      <Navbar />

      {/* Hero */}
      <div className="pt-28">
        <div className="mx-auto max-w-5xl px-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(56,189,248,0.08)]"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs tracking-[0.22em] text-white/60">PORTFOLIO</div>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  {SITE.name}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {SITE.tagline}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-sky-300/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                    Full-Stack
                  </span>
                  <span className="rounded-full border border-sky-300/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                    ML Pipelines
                  </span>
                  <span className="rounded-full border border-sky-300/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                    Systems
                  </span>
                  <span className="rounded-full border border-sky-300/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                    Leadership
                  </span>
                </div>
              </div>

              <div className="flex items-center">
                <motion.div
                  className="relative h-36 w-36 overflow-hidden rounded-3xl border border-sky-300/25 bg-black/30 shadow-[0_0_0_1px_rgba(56,189,248,0.18)] sm:h-40 sm:w-40 md:h-44 md:w-44"
                  animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/me.jpg"
                    alt={`${SITE.name} profile photo`}
                    fill
                    priority
                    sizes="(max-width: 640px) 144px, (max-width: 768px) 160px, 176px"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]">
              <div className="text-base font-semibold text-white">Education</div>
              <div className="mt-2 text-base text-white/80">{EDUCATION.school}</div>
              <div className="mt-1 text-base text-white/70">{EDUCATION.degree}</div>
              <div className="mt-2 text-sm text-white/60">{EDUCATION.meta}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]">
              <div className="text-base font-semibold text-white">Focus</div>
              <div className="mt-2 text-base text-white/80">
                I build fast, reliable products—from UI polish to backend + ML systems—then ship with measurable results.
              </div>
              <div className="mt-3 text-sm text-white/60">
                Currently: scaling projects + prepping for SWE internships.
              </div>
            </div>
          </div>
        </div>
      </div>

      <Section id="about" eyebrow="Overview" title="About">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm leading-relaxed text-white/80 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]">
          I’m a UC San Diego Math + CS student who likes building products that feel smooth and intentional. I’ve led
          student engineering orgs, taught systems/tools, shipped full-stack apps, and built ML pipelines. My sweet spot
          is combining clean UX, solid engineering fundamentals, and real metrics.
          <div className="mt-4 text-xs text-white/60">
            Coursework includes systems, operating systems, networks, and algorithm design.
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-sky-300/20 hover:bg-sky-500/5 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12)]">
          <div className="text-sm font-semibold text-white">Relevant coursework</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {EDUCATION.coursework.map((c) => (
              <span
                key={c}
                className="rounded-full border border-sky-300/10 bg-black/20 px-3 py-1 text-xs text-white/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Leadership + impact" title="Experience">
        <Experience />
      </Section>

      <Section id="projects" eyebrow="Selected work" title="Projects">
        <Projects />
      </Section>

      <Section id="skills" eyebrow="Toolbox" title="Skills">
        <Skills />
      </Section>

      <Section id="contact" eyebrow="Say hello" title="Contact">
        <Contact />
        <div className="mt-10 text-center text-xs text-white/50">
          © 2026 Mohammed Zaid. All rights reserved.
        </div>
      </Section>
    </main>
  );
}
