"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 클립보드 API를 못 쓰는 환경을 위한 대체 방법
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function Contact() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  };

  const onCopy = async () => {
    const ok = await copyText(profile.email);
    showToast(ok ? "이메일 주소가 복사되었어요" : "복사하지 못했어요. 주소를 직접 선택해 주세요");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-accent/[0.14] via-white/[0.03] to-accent-2/[0.1] px-6 py-16 text-center md:px-12 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-accent/20 blur-[110px]"
          />
          <p className="relative text-sm font-medium text-accent">연락처</p>
          <h2 className="relative mt-3 text-[clamp(1.9rem,5vw,3.2rem)] font-bold leading-[1.2] tracking-tight text-white">
            함께 만들어 볼까요?
          </h2>
          <p className="relative mx-auto mt-5 max-w-md text-zinc-400 md:text-lg">
            프로젝트 이야기든 가벼운 인사든, 편하게 연락 주세요.
          </p>

          <p className="relative mt-8 select-all text-lg font-medium text-white md:text-xl">{profile.email}</p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={onCopy}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-bg shadow-[0_10px_40px_-10px_rgba(249,168,212,0.6)]"
            >
              이메일 복사
            </motion.button>
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-accent/60"
            >
              메일 보내기
            </motion.a>
            <motion.a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-accent/60"
            >
              GitHub ↗
              <span className="sr-only"> (새 탭에서 열림)</span>
            </motion.a>
          </div>
        </div>
      </Reveal>

      {/* 복사 알림 토스트 */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="rounded-full border border-white/15 bg-surface-2/95 px-5 py-3 text-sm font-medium text-white shadow-2xl backdrop-blur-md"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
