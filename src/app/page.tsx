"use client";

import { useMemo, useState } from "react";

const greetings = [
  { label: "中文", message: "你好，世界！" },
  { label: "English", message: "Hello, world!" },
  { label: "日本語", message: "こんにちは、世界！" },
  { label: "한국어", message: "안녕하세요, 세상!" }
];

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGreeting = useMemo(() => greetings[activeIndex], [activeIndex]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white/70 p-10 shadow-xl backdrop-blur">
        <div className="flex flex-col gap-10">
          <header>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Agentic Greeting</p>
            <h1 className="mt-3 text-5xl font-semibold text-slate-900">
              {activeGreeting.message}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              用不同的语言打招呼。点击下方的标签即可切换问候语，探索语言的魅力。
            </p>
          </header>

          <div className="flex flex-wrap gap-3">
            {greetings.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                  onClick={() => setActiveIndex(index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <footer className="text-sm text-slate-500">
            <p>愿每一次问候都能带来新的连接与友谊。</p>
          </footer>
        </div>
      </section>
    </main>
  );
}
