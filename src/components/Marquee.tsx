import { skillGroups } from "@/data/portfolio";

/** 기술 이름이 흐르는 띠. 마우스를 올리면 멈춰요 */
export default function Marquee() {
  const items = skillGroups.flatMap((g) => g.items);

  return (
    <div
      aria-hidden="true"
      className="group relative overflow-hidden border-y border-white/[0.06] py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-zinc-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
