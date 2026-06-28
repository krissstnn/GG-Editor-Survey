import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Editor Survey...");

  const existing = await prisma.survey.findUnique({ where: { slug: "editor" } });
  if (existing) {
    console.log("Deleting existing editor survey...");
    await prisma.survey.delete({ where: { slug: "editor" } });
  }

  const survey = await prisma.survey.create({
    data: {
      slug: "editor",
      title: "Анкета для монтажеров — Global Generation",
      description:
        "Короткий отбор для монтажеров образовательных роликов про поступление в США и Италию: опыт в Premiere Pro и After Effects, ссылки на работы, формат сотрудничества и тестовое на 40-50 секунд.",
      status: "ACTIVE",
      heroTitle: "Анкета для монтажеров Global Generation",
      ndaText: null,
      successMessage:
        "Спасибо! Мы посмотрим анкету и работы. Если опыт и стиль подходят, пришлем тестовое задание и следующие шаги в Telegram.",
      maxScore: 75,
      dedupFieldKey: "telegramUsername",
      scoreTiers: [
        { label: "Сильный кандидат", min: 60 },
        { label: "Можно звать на тестовое", min: 40 },
        { label: "Нужно проверить вручную", min: 20 },
        { label: "Слабое совпадение", min: 0 },
      ],
      pages: {
        create: [
          {
            title: "Контакты",
            sortOrder: 0,
            questions: {
              create: [
                {
                  fieldKey: "name",
                  label: "Имя и фамилия",
                  type: "TEXT",
                  required: true,
                  sortOrder: 0,
                  maxPoints: 0,
                },
                {
                  fieldKey: "telegramUsername",
                  label: "Telegram",
                  description: "Укажите username, начиная с @",
                  type: "TEXT",
                  required: true,
                  sortOrder: 1,
                  config: { prefix: "@" },
                  maxPoints: 0,
                },
              ],
            },
          },
          {
            title: "Программы",
            sortOrder: 1,
            questions: {
              create: [
                {
                  fieldKey: "premiereAfterEffects",
                  label: "Работаете ли вы и в Premiere Pro, и в After Effects?",
                  description:
                    "Для этой роли мы рассматриваем кандидатов, которые уверенно работают в обеих программах: монтируют в Premiere Pro и работают с готовыми плашками/ассетами в After Effects.",
                  type: "RADIO",
                  required: true,
                  sortOrder: 0,
                  scoringCategory: "software",
                  maxPoints: 30,
                  options: {
                    create: [
                      {
                        value: "yes",
                        label: "Да",
                        sortOrder: 0,
                        points: 30,
                      },
                      {
                        value: "no",
                        label: "Нет",
                        sortOrder: 1,
                        points: 0,
                      },
                    ],
                  },
                },
                {
                  fieldKey: "otherEditingSoftware",
                  label: "В каких программах вы работаете?",
                  description:
                    "Напишите, пожалуйста, ваш основной стек. Важно: на эту роль мы в первую очередь рассматриваем кандидатов, которые уверенно владеют именно Premiere Pro и After Effects.",
                  type: "TEXTAREA",
                  required: true,
                  sortOrder: 1,
                  showIf: { fieldKey: "premiereAfterEffects", value: "no" },
                  maxPoints: 0,
                },
                {
                  fieldKey: "formats",
                  label: "С какими форматами у вас был опыт?",
                  description:
                    "Можно отметить все близкие варианты. Это не фильтр: если точного совпадения нет, просто покажите в портфолио работы, где видно ваш уровень.",
                  type: "CHECKBOX",
                  required: false,
                  sortOrder: 2,
                  maxPoints: 0,
                  options: {
                    create: [
                      { value: "youtube_long", label: "Длинные YouTube-ролики", sortOrder: 0 },
                      { value: "talking_head", label: "Говорящая голова / экспертные видео", sortOrder: 1 },
                      { value: "podcasts", label: "Подкасты", sortOrder: 2 },
                      { value: "travel", label: "Тревел-видео", sortOrder: 3 },
                      { value: "vlogs", label: "Влоги", sortOrder: 4 },
                      { value: "shorts", label: "Короткие вертикальные видео", sortOrder: 5 },
                      { value: "ads", label: "Рекламные креативы", sortOrder: 6 },
                    ],
                  },
                },
                {
                  fieldKey: "testReadiness",
                  label: "Готовы ли вы выполнить небольшой обязательный тест?",
                  type: "RADIO",
                  required: true,
                  sortOrder: 3,
                  maxPoints: 0,
                  options: {
                    create: [
                      { value: "yes", label: "Да, готов(а)", sortOrder: 0 },
                      { value: "no", label: "Нет, не готов(а)", sortOrder: 1 },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Работы",
            sortOrder: 2,
            questions: {
              create: [
                {
                  fieldKey: "similarWork1",
                  label: "Ссылка на похожую работу #1",
                  description:
                    "Если нет точного совпадения с нашим форматом, пришлите работу, где видно темп, структуру, работу со смыслом и аккуратность монтажа.",
                  type: "TEXT",
                  required: true,
                  sortOrder: 0,
                  scoringCategory: "portfolio",
                  maxPoints: 10,
                  scoringRules: {
                    type: "textLength",
                    tiers: [
                      { min: 10, points: 10 },
                      { min: 1, points: 3 },
                    ],
                  },
                },
                {
                  fieldKey: "similarWork2",
                  label: "Ссылка на похожую работу #2",
                  type: "TEXT",
                  required: true,
                  sortOrder: 1,
                  scoringCategory: "portfolio",
                  maxPoints: 10,
                  scoringRules: {
                    type: "textLength",
                    tiers: [
                      { min: 10, points: 10 },
                      { min: 1, points: 3 },
                    ],
                  },
                },
                {
                  fieldKey: "bestWork",
                  label: "Пришлите 1 ссылку на вашу лучшую работу в монтаже",
                  description: "Это может быть не похожий формат, но работа должна хорошо показывать ваш уровень.",
                  type: "TEXT",
                  required: true,
                  sortOrder: 2,
                  scoringCategory: "best_work",
                  maxPoints: 10,
                  scoringRules: {
                    type: "textLength",
                    tiers: [
                      { min: 10, points: 10 },
                      { min: 1, points: 3 },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Формат работы",
            sortOrder: 3,
            questions: {
              create: [
                {
                  fieldKey: "collaborationFormat",
                  label:
                    "Подходит ли вам формат: сначала проектная работа, затем при хорошем результате — стабильное сотрудничество?",
                  type: "RADIO",
                  required: true,
                  sortOrder: 0,
                  scoringCategory: "availability",
                  config: {
                    variant: "work_format",
                    infoTitle: "Как устроена работа",
                    infoText:
                      "Можно начать с 1 ролика в неделю, чтобы спокойно влиться в процесс. Дальше базовый темп — 2 ролика в неделю. В среднем ролик длится 15-20 минут. На один ролик обычно даем 3 дня с учетом правок. Оплата — 7,5 долларов за минуту готового ролика.",
                  },
                  maxPoints: 15,
                  options: {
                    create: [
                      { value: "yes", label: "Да, такой формат подходит", sortOrder: 0, points: 15 },
                      { value: "discuss", label: "Хочу обсудить детали", sortOrder: 1, points: 7 },
                    ],
                  },
                },
              ],
            },
          },
          {
            title: "Тестовое",
            sortOrder: 4,
            questions: {
              create: [
                {
                  fieldKey: "testTaskInfo",
                  label:
                    "Я понял(а) задачу: нужно обыграть референс в стилистике канала, а не делать кино или монтаж в своем стиле",
                  description:
                    "Тестовое выполняется сразу после анкеты. Хронометраж тестового фрагмента: 40-50 секунд.",
                  type: "CONSENT",
                  required: false,
                  sortOrder: 0,
                  config: {
                    variant: "editor_test_task",
                    references: [
                      {
                        title: "Референс по стилю монтажа",
                        url: "https://www.youtube.com/watch?v=U0TIKKIUgS8&t=1s",
                        embedUrl: "https://www.youtube.com/embed/U0TIKKIUgS8?start=1",
                      },
                    ],
                    materials: [
                      {
                        title: "Исходник для тестового",
                        description:
                          "Работайте с этим отдельным исходником, а референс используйте только как ориентир по стилю и логике.",
                        url: "https://drive.google.com/file/d/1ypxveaLuL-MCYMMPiP-MJtkIWYYHP3K4/view?usp=drive_link",
                      },
                      {
                        title: "Ассеты для тестового",
                        description:
                          "Фоны, плашки, шрифт Mulish и AE-проект. After Effects 2025 обязателен.",
                        url: "https://drive.google.com/drive/folders/1pgXETyIQR3Nd98u4bF7Jlt2cpJqS2bBN",
                      },
                      {
                        title: "Дополнительные материалы ведущего",
                        description:
                          "Используйте эти материалы только если они подходят по контексту и помогают раскрыть смысл фрагмента.",
                        url: "https://drive.google.com/drive/folders/1UyXm5NEXswrh64tz6jZxU4G-ld299FEx?usp=drive_link",
                      },
                    ],
                  },
                  maxPoints: 0,
                },
                {
                  fieldKey: "testSubmissionUrl",
                  label: "Ссылка на готовое тестовое",
                  description:
                    "Загрузите готовый MP4 на любой диск и вставьте ссылку с открытым доступом. Формат файла: Имя_Фамилия_Test_Edit.",
                  type: "TEXT",
                  required: true,
                  sortOrder: 1,
                  maxPoints: 0,
                },
              ],
            },
          },
        ],
      },
    },
  });

  console.log(`Created Editor survey: ${survey.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
