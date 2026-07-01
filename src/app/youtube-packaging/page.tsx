"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: CalendarDays,
    label: "12–16 роликов",
    sub: "в среднем за месяц",
  },
  {
    icon: FileText,
    label: "Концепция + ТЗ",
    sub: "финальный дизайн делает дизайнер",
  },
];

export default function YouTubePackagingLandingPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleStart = () => {
    setLoading(true);
    router.push("/s/youtube-packaging");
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
            Global Generation · YouTube
          </span>
        </div>

        <section
          className="mb-6 text-center animate-fade-up"
          style={{ animationDelay: "80ms" }}
        >
          <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Продюсер{" "}
            <span className="gradient-text">YouTube-упаковки</span>
          </h1>
          <div className="hero-line mt-5 mb-5" />
          <p className="text-lg leading-relaxed text-slate-500">
            Ищем человека, который возьмёт на себя упаковку 12–16 новых роликов
            в месяц: от изучения материала и поиска сильного угла до постановки
            задач дизайнеру и анализа результатов после публикации.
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
          <p className="text-sm leading-relaxed text-slate-500">
            Это не позиция дизайнера. Финальные превью собирает дизайнер. Задача
            продюсера — придумать сильную концепцию, найти референсы и материалы,
            поставить понятное ТЗ, дать правки и принять результат.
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
          Короткая анкета + тестовое · ответы видит команда Global Generation
        </p>
      </main>
    </div>
  );
}
