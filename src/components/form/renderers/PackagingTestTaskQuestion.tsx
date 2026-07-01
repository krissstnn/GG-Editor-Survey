"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, ExternalLink } from "lucide-react";

interface SourceVideo {
  title: string;
  format: string;
  url: string;
}

interface Props {
  question: {
    id: string;
    config?: Record<string, unknown> | null;
  };
}

function getYouTubeThumbnail(url: string) {
  try {
    const videoId = new URL(url).searchParams.get("v");
    return videoId
      ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      : null;
  } catch {
    return null;
  }
}

export default function PackagingTestTaskQuestion({ question }: Props) {
  const [showConceptDetails, setShowConceptDetails] = useState(false);
  const sources =
    (question.config?.sources as SourceVideo[] | undefined) || [];

  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
      <h3 className="text-xl font-semibold text-slate-900">
        Переупакуйте два опубликованных YouTube-ролика
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Мы предлагаем два разных формата: широкий подкаст и ролик в формате
        «говорящая голова». Это поможет нам понять, как вы работаете с разными
        темами и форматами контента.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {sources.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-xl border border-blue-100 bg-white/70 text-sm transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
          >
            {getYouTubeThumbnail(source.url) && (
              <span className="relative block aspect-video overflow-hidden bg-slate-100">
                <img
                  src={getYouTubeThumbnail(source.url) || ""}
                  alt={`Превью ролика: ${source.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/5 transition group-hover:bg-black/15">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
                    <span className="ml-0.5 block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" />
                  </span>
                </span>
              </span>
            )}
            <span className="flex items-start justify-between gap-3 px-4 py-3">
              <span>
                <span className="font-semibold text-blue-700">
                  Видео {index + 1} · {source.format}
                </span>
                <span className="mt-1 block leading-relaxed text-slate-700">
                  {source.title}
                </span>
              </span>
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-500" />
            </span>
          </a>
        ))}
      </div>

      <h4 className="mt-6 text-sm font-semibold text-slate-900">
        Для каждого ролика
      </h4>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
        <li>Коротко объясните, почему текущая упаковка могла не сработать.</li>
        <li>Предложите три новых заголовка и выберите один основной.</li>
        <li>
          Предложите две–три концепции превью и выберите одну основную.
        </li>
        <li>
          Коротко объясните, почему выбранная связка заголовка и превью должна
          сработать.
        </li>
      </ol>

      <div className="mt-5 rounded-xl border-2 border-amber-400 bg-amber-50/90 p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-200 text-amber-800">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-relaxed text-slate-900">
              Финальный дизайн превью делать не нужно
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Достаточно понятно описать концепцию так, как вы передали бы её
              дизайнеру.
            </p>
            <button
              type="button"
              onClick={() => setShowConceptDetails((current) => !current)}
              aria-expanded={showConceptDetails}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-2 text-sm font-semibold text-amber-800 transition hover:border-amber-500 hover:bg-amber-100"
            >
              {showConceptDetails ? "Свернуть" : "Развернуть"}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showConceptDetails ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {showConceptDetails && (
          <div className="mt-4 grid gap-2 border-t border-amber-200 pt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-sm font-semibold text-slate-900">
                Спикеры и эмоции
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Кто должен быть на превью, какая эмоция или реакция считывается.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-sm font-semibold text-slate-900">
                Фон и контекст
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Какой задний фон, место или визуальный контекст нужен.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-sm font-semibold text-slate-900">
                Главный объект
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Что зритель должен заметить первым и в чём конфликт кадра.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-sm font-semibold text-slate-900">
                Короткий текст
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Только если нужен: максимально краткая фраза, которая дополняет
                заголовок, а не повторяет его.
              </p>
            </div>
            <p className="text-xs leading-relaxed text-slate-500 sm:col-span-2">
              Не нужно подробно расписывать цвета, шрифты и расположение каждого
              элемента — важна ясная идея, которую дизайнер сможет реализовать.
            </p>
          </div>
        )}
      </div>

      <h4 className="mt-6 text-sm font-semibold text-slate-900">
        Что мы оцениваем
      </h4>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
        <li>понимание аудитории и содержания ролика;</li>
        <li>силу и честность выбранного угла;</li>
        <li>связь заголовка и превью;</li>
        <li>умение понятно сформулировать задачу дизайнеру.</li>
      </ul>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Нам не нужен кликбейт ради клика. Новая упаковка должна усиливать
        интерес к ролику, но подтверждаться его содержанием.
      </p>

      <h4 className="mt-6 text-sm font-semibold text-slate-900">
        Референсы — необязательно
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Для наглядности можно добавить примеры конкурентов или роликов из
        смежных ниш. Оформите результат в Google Docs, Notion, Miro или другом
        сервисе, который открывается по ссылке.
      </p>
    </div>
  );
}
