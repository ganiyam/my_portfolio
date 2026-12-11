import { careers, profile, projects, skillGroups, strengths } from "@/data/portfolio";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  const skillCount = skillGroups.reduce((sum, g) => sum + g.items.length, 0);
  const stats = [
    { label: "프로젝트", value: projects.length, suffix: "개" },
    { label: "다뤄 본 기술", value: skillCount, suffix: "개" },
    { label: "근무한 회사", value: careers.length, suffix: "곳" },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHead
            eyebrow="소개"
            title={
              <>
                보이는 화면 뒤의
                <br />
                <span className="text-gradient">구조까지 만져요</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-[1.85] text-zinc-400 md:text-[17px]">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="card flex flex-col-reverse px-4 py-5 text-center">
                  <dt className="mt-1.5 text-xs text-zinc-500 md:text-sm">{s.label}</dt>
                  <dd className="text-3xl font-bold text-white md:text-4xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ul className="grid gap-4">
          {strengths.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1}>
              <div className="card group flex gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 md:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-sm font-bold text-accent">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-400">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
