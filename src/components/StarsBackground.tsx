"use client";

import dynamic from "next/dynamic";

// 서버 렌더링에서는 window가 없으므로 클라이언트에서만 불러옵니다.
const StarsCanvas = dynamic(() => import("./StarsCanvas"), { ssr: false });

export default function StarsBackground() {
  return <StarsCanvas />;
}
