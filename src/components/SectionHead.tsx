import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  align?: "left" | "center";
};

export default function SectionHead({ eyebrow, title, desc, align = "left" }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-medium tracking-wide text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(1.75rem,4.2vw,2.75rem)] font-bold leading-[1.2] tracking-tight text-white">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">{desc}</p>}
    </Reveal>
  );
}
