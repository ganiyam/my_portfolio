"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/portfolio";
import ProjectThumb from "./ProjectThumb";

type Props = {
  project: Project;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, index, total, onClose, onNavigate }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // 모달은 클릭 후에만 렌더되므로 처음부터 화면 크기를 알 수 있어요 (애니메이션이 중간에 바뀌지 않게)
  const [isMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  // 배경 스크롤 잠금, 포커스 이동·복귀, ESC 닫기, 포커스 트랩
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      trigger?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[70]">
      {/* 바깥을 누르면 닫혀요 */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        initial={isMobile ? { y: "100%", opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
        animate={isMobile ? { y: 0, opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={isMobile ? { y: "100%", opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl border border-white/10 bg-surface-2 outline-none md:inset-0 md:m-auto md:h-fit md:max-h-[86vh] md:max-w-2xl md:rounded-3xl"
      >
        {/* 모바일 시트 손잡이 */}
        <div aria-hidden="true" className="mx-auto mt-3 h-1 w-10 rounded-full bg-white/20 md:hidden" />

        <ProjectThumb project={project} large />

        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id="project-modal-title" className="text-2xl font-bold text-white md:text-3xl">
              {project.title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/12 text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full bg-accent/10 px-3 py-1 text-[13px] font-medium text-accent">
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-6 leading-relaxed text-zinc-300">{project.summary}</p>

          <h4 className="mt-8 text-sm font-semibold text-white">구현한 내용</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-zinc-300">
                <span aria-hidden="true" className="mt-[10px] size-1.5 shrink-0 rounded-full bg-accent-2" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex items-center justify-between border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              className="rounded-full border border-white/12 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              ← 이전
            </button>
            <span className="text-sm text-zinc-500">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              className="rounded-full border border-white/12 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              다음 →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
