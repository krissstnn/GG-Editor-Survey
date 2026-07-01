export const youtubePackagingSurveyTemplate = {
  id: "local-youtube-packaging-survey",
  slug: "youtube-packaging",
  title: "Продюсер YouTube-упаковки",
  description:
    "Ищем человека, который возьмёт на себя упаковку 12–16 новых роликов в месяц: от изучения материала и поиска сильного угла до постановки задач дизайнеру и анализа результатов после публикации.",
  heroTitle: "Продюсер YouTube-упаковки",
  ndaText: null,
  successMessage:
    "Мы посмотрим ваши ответы и тестовое задание. Если поймём, что подходим друг другу, свяжемся с вами в Telegram.",
  dedupFieldKey: "telegramUsername",
  pages: [
    {
      id: "packaging-contacts",
      title: "Давайте познакомимся",
      sortOrder: 0,
      questions: [
        {
          id: "packaging-name",
          fieldKey: "name",
          label: "Имя и фамилия",
          description: "Как к вам обращаться?",
          type: "TEXT",
          required: true,
          sortOrder: 0,
          config: { placeholder: "Имя и фамилия" },
          showIf: null,
          options: [],
        },
        {
          id: "packaging-telegram",
          fieldKey: "telegramUsername",
          label: "Telegram",
          description:
            "Укажите актуальный Telegram, по которому мы сможем с вами связаться.",
          type: "TEXT",
          required: true,
          sortOrder: 1,
          config: { prefix: "@", placeholder: "@username" },
          showIf: null,
          options: [],
        },
      ],
    },
    {
      id: "packaging-experience",
      title: "Расскажите о своём опыте",
      sortOrder: 1,
      questions: [
        {
          id: "channelExample1",
          fieldKey: "channelExample1",
          label: "Расскажите о своём опыте",
          description:
            "Добавьте ссылку на канал или отдельные ролики, в упаковке которых вы участвовали, и коротко напишите, за что отвечали. Коммерческий опыт необязателен — можно показать собственный или учебный проект.",
          type: "TEXTAREA",
          required: true,
          sortOrder: 0,
          config: {
            placeholder: "Ссылка и короткое описание вашей роли",
          },
          showIf: null,
          options: [],
        },
        {
          id: "packagingTestReadiness",
          fieldKey: "testReadiness",
          label: "Готовы ли вы выполнить небольшое тестовое задание?",
          description:
            "Тестовое поможет и вам, и нам понять, подходим ли мы друг другу по подходу к упаковке и формату работы.",
          type: "RADIO",
          required: true,
          sortOrder: 1,
          config: null,
          showIf: null,
          options: [
            { id: "ready", value: "yes", label: "Да, готов(а)" },
            { id: "not-ready", value: "no", label: "Нет, не готов(а)" },
          ],
        },
      ],
    },
    {
      id: "packaging-responsibilities",
      title: "С какими задачами вы уже работали?",
      sortOrder: 2,
      questions: [
        {
          id: "packagingResponsibilities",
          fieldKey: "packagingResponsibilities",
          label:
            "Можно выбрать несколько вариантов.",
          description: null,
          type: "CHECKBOX",
          required: true,
          sortOrder: 0,
          config: null,
          showIf: null,
          options: [
            {
              id: "angle",
              value: "angle",
              label:
                "Изучал(а) ролики, находил(а) сильный угол подачи и придумывал(а) заголовки",
            },
            {
              id: "concepts",
              value: "concepts",
              label:
                "Придумывал(а) концепции превью и подбирал(а) референсы и материалы",
            },
            {
              id: "briefs",
              value: "briefs",
              label:
                "Составлял(а) ТЗ дизайнеру, давал(а) правки и принимал(а) результат",
            },
            {
              id: "analytics",
              value: "analytics",
              label:
                "Следил(а) за CTR, запускал(а) A/B-тесты и переупаковывал(а) ролики",
            },
            {
              id: "no_experience",
              value: "no_experience",
              label:
                "Прямого опыта пока нет, но готов(а) показать свой подход в тестовом",
            },
          ],
        },
      ],
    },
    {
      id: "packaging-format",
      title: "Как будет устроена работа",
      sortOrder: 3,
      questions: [
        {
          id: "packagingWorkOverview",
          fieldKey: "workOverview",
          label: "Как будет устроена работа",
          description: null,
          type: "CONSENT",
          required: false,
          sortOrder: 0,
          config: { variant: "packaging_work_overview" },
          showIf: null,
          options: [],
        },
      ],
    },
    {
      id: "packaging-test",
      title: "Тестовое задание",
      sortOrder: 4,
      questions: [
        {
          id: "packagingTestTaskInfo",
          fieldKey: "testTaskInfo",
          label: "Переупаковать опубликованный ролик",
          description: null,
          type: "CONSENT",
          required: false,
          sortOrder: 0,
          config: {
            variant: "packaging_test_task",
            sources: [
              {
                title: "АЙСБЕРГ ПОСТУПЛЕНИЯ В США: что скрывают от тебя?",
                format: "говорящая голова",
                url: "https://www.youtube.com/watch?v=0KLMB7rUsDY",
              },
              {
                title:
                  "Гарвард — самый большой миф образования. Что скрывается за громким именем?",
                format: "широкий подкаст",
                url: "https://www.youtube.com/watch?v=8rDk8djV92M",
              },
            ],
          },
          showIf: null,
          options: [],
        },
        {
          id: "packagingTestSubmissionUrl",
          fieldKey: "testSubmissionUrl",
          label: "Ссылка на выполненное тестовое",
          description:
            "Проверьте, что документ или доска открываются без запроса доступа.",
          type: "TEXT",
          required: true,
          sortOrder: 1,
          config: { placeholder: "https://" },
          showIf: null,
          options: [],
        },
      ],
    },
  ],
};
