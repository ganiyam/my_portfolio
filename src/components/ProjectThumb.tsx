import type { Project } from "@/data/portfolio";

/**
 * 스크린샷이 없어도 카드가 비어 보이지 않도록 만든 임시 썸네일입니다.
 * 나중에 실제 이미지를 넣고 싶으면 Project 타입에 image 필드를 추가해서 교체하세요.
 */
export default function ProjectThumb({ project, large = false }: { project: Project; large?: boolean }) {
  const { hue } = project;
  const bg = `linear-gradient(135deg, hsl(${hue} 70% 62% / 0.35), hsl(${(hue + 50) % 360} 70% 55% / 0.12))`;

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${large ? "h-44 md:h-56" : "h-44"}`}
      style={{ background: bg }}
    >
      {/* 화면 스케치 */}
      <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-b-0 border-white/20 bg-bg/55 backdrop-blur-sm">
        <div className="flex gap-1.5 px-3 py-2.5">
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
        </div>
        <div className="space-y-2 px-4">
          <div className="h-2 w-2/5 rounded bg-white/25" />
          <div className="h-2 w-3/5 rounded bg-white/12" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-10 rounded-md" style={{ background: `hsl(${hue} 80% 70% / 0.45)` }} />
            <div className="h-10 rounded-md bg-white/10" />
            <div className="h-10 rounded-md bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
