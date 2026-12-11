import { projects } from "@/data/portfolio";

export default function AnnouncementBar() {
  return (
    <div className="relative z-[55] border-b border-white/[0.06] bg-white/[0.03] text-center">
      <a
        href="#projects"
        className="group inline-flex min-h-10 flex-wrap items-center justify-center gap-x-2 px-4 py-2 text-[13px] text-zinc-300"
      >
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
          Portfolio
        </span>
        <span>
          React · Next.js 프론트엔드 프로젝트 {projects.length}개 둘러보기
        </span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
    </div>
  );
}
