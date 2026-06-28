"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clapperboard,
  Clock3,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: Clapperboard,
    label: "Premiere Pro + After Effects",
    sub: "обязательный стек",
  },
  {
    icon: Clock3,
    label: "2 ролика в неделю",
    sub: "обычно по 10-20 минут",
  },
];

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleStart = () => {
    setLoading(true);
    router.push("/s/editor");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="animated-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>
      <div className="hero-ring hero-ring-1" />
      <div className="hero-ring hero-ring-2" />
      <div className="hero-ring hero-ring-3" />
      <div className="hero-dot hero-dot-1" />
      <div className="hero-dot hero-dot-2" />
      <div className="hero-dot hero-dot-3" />

      <main className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div
          className="mb-8 flex justify-center animate-fade-up"
          style={{ animationDelay: "0ms" }}
        >
          <span className="hero-badge">
            <Sparkles className="h-3.5 w-3.5" />
            Global Generation · отбор монтажеров
          </span>
        </div>

        <section
          className="mb-6 text-center animate-fade-up"
          style={{ animationDelay: "80ms" }}
        >
          <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Стать монтажером{" "}
            <span className="gradient-text">Global Generation</span>
          </h1>
          <div className="hero-line mt-5 mb-5" />
          <p className="text-lg text-slate-500 leading-relaxed">
            Мы ищем монтажеров, которые умеют работать по референсу,
            использовать готовую визуальную систему и стабильно сдавать ролики
            в стиле нашего канала. Основные темы — поступление в США и Италию.
          </p>
        </section>

        <section
          className="hero-stats mb-10 animate-fade-up"
          style={{ animationDelay: "160ms" }}
        >
          {FEATURES.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="hero-stat">
              <div className="hero-stat-icon bg-blue-50/80">
                <Icon className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <div className="hero-stat-value">{label}</div>
                <div className="hero-stat-label">{sub}</div>
              </div>
            </div>
          ))}
        </section>

        <section
          className="glass-card mb-10 p-6 animate-fade-up"
          style={{ animationDelay: "240ms" }}
        >
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Как устроен отбор
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Сначала короткая анкета и ссылки на ваши работы, затем сразу
            тестовое на 40-50 секунд по нашим исходникам, ассетам и референсу.
            На старте работаем проектно: если темп, качество и коммуникация
            подходят, переходим к стабильному сотрудничеству.
          </p>
        </section>

        <div
          className="flex justify-center animate-fade-up"
          style={{ animationDelay: "400ms" }}
        >
          <button
            onClick={handleStart}
            disabled={loading}
            className="btn-cta-hero gap-3 disabled:opacity-70"
          >
            {loading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <ArrowRight className="h-5 w-5" />
            )}
            Заполнить анкету
          </button>
        </div>

        <p
          className="mt-4 text-center text-xs text-slate-400 animate-fade-up"
          style={{ animationDelay: "480ms" }}
        >
          ~5 минут · без PIN-кода · ответы видны команде Global Generation
        </p>
      </main>
    </div>
  );
}
