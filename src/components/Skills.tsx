"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];

  // 방향키로 탭 이동 (접근성)
  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % skillGroups.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + skillGroups.length) % skillGroups.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = skillGroups.length - 1;
    const id = skillGroups[next].id;
    setActiveId(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        eyebrow="기술"
        title={
          <>
            쓰는 도구를 <span className="text-gradient">한눈에</span>
          </>
        }
        desc="카테고리를 눌러 확인해 보세요."
      />

      <Reveal delay={0.1} className="mt-12 grid gap-5 lg:grid-cols-[280px_1fr]">
        {/* 탭 목록: 모바일은 가로 스크롤, 데스크톱은 세로 목록 */}
        <div
          role="tablist"
          aria-label="기술 카테고리"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
        >
          {skillGroups.map((g, i) => {
            const selected = g.id === activeId;
            return (
              <button
                key={g.id}
                ref={(el) => {
                  tabRefs.current[g.id] = el;
                }}
                id={`tab-${g.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${g.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(g.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`relative shrink-0 rounded-2xl px-5 py-3.5 text-left text-[15px] font-medium transition-colors lg:py-4 ${
                  selected ? "text-bg" : "text-zinc-400 hover:text-white"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skill-pill"
                    className="absolute inset-0 -z-10 rounded-2xl bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                {!selected && (
                  <span className="absolute inset-0 -z-10 rounded-2xl border border-white/10 bg-white/[0.02]" />
                )}
                {g.label}
              </button>
            );
          })}
        </div>

        {/* 탭 내용 */}
        <div className="card min-h-[260px] overflow-hidden p-6 md:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={`panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-xl font-semibold text-white md:text-2xl">{active.label}</h3>
              <p className="mt-2 text-zinc-400">{active.caption}</p>

              <ul className="mt-8 flex flex-wrap gap-2.5">
                {active.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.85, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, type: "spring", stiffness: 320, damping: 22 }}
                    className="rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[15px] text-zinc-100 transition-colors hover:border-accent/60 hover:bg-accent/10"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
