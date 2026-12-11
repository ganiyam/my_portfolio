"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/data/portfolio";
import ProjectModal from "./ProjectModal";
import ProjectThumb from "./ProjectThumb";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Projects() {
  const [filterIdx, setFilterIdx] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const match = projectFilters[filterIdx].match;
    return match ? projects.filter((p) => p.tags.includes(match)) : projects;
  }, [filterIdx]);

  const openIndex = visible.findIndex((p) => p.id === openId);
  const openProject = openIndex >= 0 ? visible[openIndex] : null;

  const navigate = (dir: -1 | 1) => {
    if (openIndex < 0) return;
    const next = (openIndex + dir + visible.length) % visible.length;
    setOpenId(visible[next].id);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        eyebrow="프로젝트"
        title={
          <>
            만들어 온 화면들, <span className="text-gradient">눌러서 자세히</span>
          </>
        }
        desc="기술을 골라 필터링하고, 카드를 눌러 구현 내용을 확인해 보세요."
      />

      {/* 필터 */}
      <Reveal delay={0.1} className="mt-10">
        <div role="group" aria-label="프로젝트 기술 필터" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          <LayoutGroup id="project-filter">
            {projectFilters.map((f, i) => {
              const selected = i === filterIdx;
              return (
                <motion.button
                  key={f.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilterIdx(i)}
                  whileTap={{ scale: 0.95 }}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    selected ? "text-bg" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  ) : (
                    <span className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.02]" />
                  )}
                  {f.label}
                </motion.button>
              );
            })}
          </LayoutGroup>
        </div>
        <p className="mt-4 text-sm text-zinc-500" aria-live="polite">
          {visible.length}개의 프로젝트
        </p>
      </Reveal>

      {/* 카드 그리드: 모바일 1열 → 태블릿 2열 → 데스크톱 3열 */}
      <motion.ul layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.button
                type="button"
                onClick={() => setOpenId(p.id)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                aria-haspopup="dialog"
                className="card group block h-full w-full overflow-hidden text-left transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-[0_0_40px_-8px_rgba(249,168,212,0.45)]"
              >
                <ProjectThumb project={p} />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                    <span
                      aria-hidden="true"
                      className="text-zinc-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    >
                      →
                    </span>
                  </div>
                  <p className="mt-2.5 line-clamp-2 min-h-[3.1rem] text-[15px] leading-relaxed text-zinc-400">
                    {p.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-zinc-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {openProject && (
          <ProjectModal
            key="project-modal"
            project={openProject}
            index={openIndex}
            total={visible.length}
            onClose={() => setOpenId(null)}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
