"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroChat, profile } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function ChatCard() {
  const [history, setHistory] = useState<number[]>([]);
  const [pending, setPending] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // 새 메시지가 생기면 카드 안에서 아래로 스크롤
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [history, pending]);

  const ask = (idx: number) => {
    if (pending !== null) return;
    setPending(idx);
    timer.current = setTimeout(() => {
      setHistory((h) => [...h, idx]);
      setPending(null);
    }, 750);
  };

  const reset = () => {
    setHistory([]);
    setPending(null);
  };

  const remaining = heroChat.map((_, i) => i).filter((i) => !history.includes(i) && i !== pending);

  return (
    <div className="card relative overflow-hidden shadow-[0_30px_80px_-30px_rgba(249,168,212,0.25)]">
      {/* 윈도우 헤더 */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-2 text-xs text-zinc-500">
          {profile.name} · {profile.role}
        </span>
      </div>

      <div
        ref={scroller}
        className="flex h-[300px] flex-col gap-3 overflow-y-auto px-5 py-5 text-[15px] leading-relaxed sm:h-[330px]"
        aria-live="polite"
      >
        <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-3 text-zinc-200">
          안녕하세요, {profile.name}입니다 👋 궁금한 걸 눌러 보세요.
        </div>

        <AnimatePresence initial={false}>
          {history.map((idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex flex-col gap-3"
            >
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-accent px-4 py-2.5 font-medium text-bg">
                {heroChat[idx].q}
              </div>
              <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-3 text-zinc-200">
                {heroChat[idx].a}
              </div>
            </motion.div>
          ))}

          {pending !== null && (
            <motion.div
              key="pending"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-3"
            >
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-accent px-4 py-2.5 font-medium text-bg">
                {heroChat[pending].q}
              </div>
              <div
                className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-3.5"
                aria-label="답변을 작성하는 중"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="size-1.5 rounded-full bg-zinc-400"
                    animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 질문 버튼 */}
      <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] px-5 py-4">
        {remaining.map((idx) => (
          <motion.button
            key={idx}
            type="button"
            layout
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => ask(idx)}
            disabled={pending !== null}
            className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-accent/60 hover:text-white disabled:opacity-40"
          >
            {heroChat[idx].q}
          </motion.button>
        ))}
        {remaining.length === 0 && pending === null && (
          <>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-bg"
            >
              프로젝트 보러 가기
            </motion.a>
            <button
              type="button"
              onClick={reset}
              className="rounded-full px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              처음부터 다시
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* 배경 글로우 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(249,168,212,0.16),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-zinc-300"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {profile.role} · {profile.name}
          </motion.p>

          <h1 className="mt-6 text-[clamp(2.2rem,6.4vw,4.1rem)] font-extrabold leading-[1.12] tracking-tight text-white">
            {profile.headline.map((line, i) => (
              <motion.span
                key={line}
                className={`block ${i === 1 ? "text-gradient" : ""}`}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease, delay: 0.1 + i * 0.12 }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
          >
            React와 Next.js를 주무기로, 사용자가 자연스럽게 이용할 수 있는 UI를 만들어요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.52 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-bg shadow-[0_10px_40px_-10px_rgba(249,168,212,0.6)]"
            >
              프로젝트 보기
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-accent/60"
            >
              연락하기
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
        >
          <ChatCard />
        </motion.div>
      </div>
    </section>
  );
}
