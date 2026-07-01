import { CalendarDays, CheckCircle, Users } from "lucide-react";

export default function PackagingWorkOverviewQuestion() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
          <CheckCircle className="h-4 w-4" />
          Что входит в задачи
        </div>
        <p className="mb-3 text-sm leading-relaxed text-slate-700">
          Продюсер самостоятельно ведёт упаковку ролика:
        </p>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
          <li>изучает материал и находит сильный угол подачи;</li>
          <li>предлагает три заголовка и две–три концепции превью;</li>
          <li>
            собирает референсы и материалы, ставит ТЗ дизайнеру и ведёт работу
            до финала;
          </li>
          <li>
            после публикации следит за результатами и при необходимости
            тестирует новую упаковку.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white/80 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Users className="h-4 w-4 text-blue-500" />
          Нагрузка
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          В среднем — 12–16 новых роликов в месяц. Основная работа связана с
          новыми выпусками. Старые ролики переупаковываем точечно, когда в этом
          есть необходимость.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white/80 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <CalendarDays className="h-4 w-4 text-blue-500" />
          Недельный цикл
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          Обычно материалы приходят в понедельник. К среде по каждому ролику
          должны быть готовы три заголовка, две–три концепции превью, референсы,
          кадры, материалы и отдельное ТЗ дизайнеру.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          До конца четверга заголовки и финальные превью должны быть утверждены,
          чтобы ролики были готовы к публикациям в пятницу, субботу и
          воскресенье. Первое время варианты обсуждаем на одном общем креативном
          созвоне в неделю.
        </p>
      </section>
    </div>
  );
}
