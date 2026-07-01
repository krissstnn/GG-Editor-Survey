import {
  Prisma,
  PrismaClient,
  QuestionType,
} from "@prisma/client";
import { youtubePackagingSurveyTemplate } from "../src/lib/youtube-packaging-survey-template";

const prisma = new PrismaClient();

type ScoreConfig = {
  category: string;
  maxPoints: number;
  rules?: Prisma.InputJsonValue;
  optionPoints?: Record<string, number>;
};

const scoring: Record<string, ScoreConfig> = {
  channelExample1: {
    category: "experience",
    maxPoints: 20,
    rules: {
      type: "textLength",
      tiers: [
        { min: 180, points: 20 },
        { min: 100, points: 14 },
        { min: 30, points: 6 },
      ],
    },
  },
  packagingResponsibilities: {
    category: "experience",
    maxPoints: 25,
    rules: {
      type: "count",
      tiers: [
        { min: 4, points: 25 },
        { min: 3, points: 18 },
        { min: 2, points: 10 },
        { min: 1, points: 4 },
      ],
    },
  },
  testSubmissionUrl: {
    category: "test",
    maxPoints: 10,
    rules: {
      type: "textLength",
      tiers: [
        { min: 10, points: 10 },
        { min: 1, points: 3 },
      ],
    },
  },
};

async function main() {
  console.log("Seeding YouTube Packaging Producer Survey...");

  const existing = await prisma.survey.findUnique({
    where: { slug: youtubePackagingSurveyTemplate.slug },
  });

  if (existing) {
    await prisma.survey.delete({
      where: { slug: youtubePackagingSurveyTemplate.slug },
    });
  }

  const survey = await prisma.survey.create({
    data: {
      slug: youtubePackagingSurveyTemplate.slug,
      title: youtubePackagingSurveyTemplate.title,
      description: youtubePackagingSurveyTemplate.description,
      heroTitle: youtubePackagingSurveyTemplate.heroTitle,
      ndaText: youtubePackagingSurveyTemplate.ndaText,
      successMessage: youtubePackagingSurveyTemplate.successMessage,
      dedupFieldKey: youtubePackagingSurveyTemplate.dedupFieldKey,
      status: "ACTIVE",
      maxScore: 55,
      scoreTiers: [
        { label: "Сильный кандидат", min: 42 },
        { label: "Звать на интервью", min: 28 },
        { label: "Проверить вручную", min: 14 },
        { label: "Слабое совпадение", min: 0 },
      ],
      pages: {
        create: youtubePackagingSurveyTemplate.pages.map((page) => ({
          title: page.title,
          sortOrder: page.sortOrder,
          questions: {
            create: page.questions.map((question) => {
              const score = scoring[question.fieldKey];
              return {
                fieldKey: question.fieldKey,
                label: question.label,
                description: question.description ?? undefined,
                type: question.type as QuestionType,
                required: question.required,
                sortOrder: question.sortOrder,
                config: question.config
                  ? (question.config as unknown as Prisma.InputJsonValue)
                  : undefined,
                showIf: question.showIf
                  ? (question.showIf as unknown as Prisma.InputJsonValue)
                  : undefined,
                scoringCategory: score?.category,
                maxPoints: score?.maxPoints ?? 0,
                scoringRules: score?.rules,
                options: {
                  create: question.options.map((option, index) => ({
                    value: option.value,
                    label: option.label,
                    sortOrder: index,
                    points: score?.optionPoints?.[option.value] ?? 0,
                  })),
                },
              };
            }),
          },
        })),
      },
    },
  });

  console.log(`Created YouTube packaging survey: ${survey.id}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
