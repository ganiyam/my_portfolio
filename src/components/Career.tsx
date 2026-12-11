"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { careers, educations } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Career() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.3 });

  return (
    <section id="career" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        eyebrow="경력 · 학력"
        title={
          <>
            걸어온 길을 <span className="text-gradient">따라가 보세요</span>
          </>
        }
      />

      {/* 경력 타임라인: 스크롤하면 선이 그려져요 */}
      <div ref={ref} className="relative mt-14">
        <div aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 md:left-[203px]" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : lineScale }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:left-[203px]"
        />

        <ol className="space-y-14 md:space-y-16">
          {careers.map((c, i) => (
            <Reveal as="li" key={c.company} delay={0.05} className="relative grid gap-3 pl-10 md:grid-cols-[180px_1fr] md:gap-12 md:pl-0">
              {/* 기간 (데스크톱은 왼쪽) */}
              <p className="text-sm font-medium text-accent md:pt-1.5 md:text-right">{c.period}</p>

              {/* 점 */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[3px] size-[22px] rounded-full border-4 border-bg bg-accent md:left-[192px] md:top-[7px]"
              />

              <div className="card p-6 transition-colors duration-300 hover:border-accent/40 md:p-8">
                <h3 className="text-xl font-semibold text-white md:text-2xl">{c.company}</h3>
                <p className="mt-1 text-zinc-400">{c.position}</p>
                <ul className="mt-5 space-y-2.5">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-zinc-300">
                      <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-accent-2" />
                      {b}
                    </li>
                  ))}
                </ul>
                {i === 0 && (
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                    현재
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* 학력 */}
      <Reveal className="mt-20">
        <h3 className="text-lg font-semibold text-white">학력</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {educations.map((e) => (
            <li key={e.school} className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
              <p className="text-sm text-accent">{e.period}</p>
              <p className="mt-2 text-lg font-semibold text-white">{e.school}</p>
              <p className="mt-2 leading-relaxed text-zinc-400">{e.desc}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
