import { CheckCircle, Download, ExternalLink, FileVideo, Info, Play, Sparkles } from "lucide-react";

interface MaterialLink {
  title: string;
  description: string;
  url: string;
}

interface ReferenceVideo {
  title: string;
  url: string;
  embedUrl: string;
}

interface Props {
  question: {
    id: string;
    label: string;
    description?: string | null;
    config?: Record<string, unknown> | null;
  };
  value: boolean;
  onChange: (value: boolean) => void;
}

function getLinks(config: Record<string, unknown> | null | undefined) {
  return {
    materials: (config?.materials as MaterialLink[] | undefined) || [],
    references: (config?.references as ReferenceVideo[] | undefined) || [],
  };
}

export default function EditorTestTaskQuestion({ question }: Props) {
  const { materials, references } = getLinks(question.config);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
          <FileVideo className="h-4 w-4" />
          Тестовое задание
        </div>
        <h3 className="text-lg font-semibold text-slate-900">
          Смонтируйте короткий фрагмент на 40-50 секунд
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Тестовое даем сразу. Нам важно увидеть, как вы понимаете речь спикера,
          работаете с нашими ассетами и обыгрываете референс. Не нужно делать
          кино или добавлять визуальный шум: нужен аккуратный, осмысленный
          монтаж в логике канала Global Generation. Основная тематика роликов:
          поступление в США и поступление в Италию.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Sparkles className="h-4 w-4 text-blue-500" />
            Что проверяем
          </div>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
            <li>Понимание смысла речи, а не монтаж ради эффектов.</li>
            <li>Работу с плашками, шрифтом Mulish, фонами и AE-ассетами.</li>
            <li>Темп, структуру, саунд-дизайн и аккуратные акценты.</li>
            <li>Способность делать канал лучше, а не работать конвейером.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-800">
            <Info className="h-4 w-4" />
            Важно про After Effects
          </div>
          <p className="text-sm leading-relaxed text-amber-900/80">
            Ассеты сделаны в <strong>After Effects 2025</strong>. Если у вас
            версия ниже, проект может не открыться. Для тестового нужен доступ
            именно к AE 2025 или совместимой версии.
          </p>
        </div>
      </div>

      {references.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Play className="h-4 w-4 text-blue-500" />
            Референс-видео
          </div>
          <div className="space-y-4">
            {references.map((reference) => (
              <div key={reference.url}>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <iframe
                    src={reference.embedUrl}
                    title={reference.title}
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Открыть референс в новой вкладке
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-3">
        {materials.map((item) => (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-slate-200 bg-white/80 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Download className="h-4 w-4 text-blue-500" />
                  {item.title}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-500" />
            </div>
          </a>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <CheckCircle className="h-4 w-4 text-blue-500" />
          Формат сдачи
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          MP4, 1920x1080. Название файла: <strong>Имя_Фамилия_Test_Edit</strong>.
          Ссылка на диск должна быть открыта для просмотра.
        </p>
      </div>
    </div>
  );
}
