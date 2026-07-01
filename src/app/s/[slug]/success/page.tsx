import { CheckCircle } from "lucide-react";
import { editorSurveyTemplate } from "@/lib/editor-survey-template";
import { youtubePackagingSurveyTemplate } from "@/lib/youtube-packaging-survey-template";

export default async function SuccessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let survey: { title: string; successMessage: string | null } | null = null;

  if (slug === "editor" && !process.env.DATABASE_URL) {
    survey = {
      title: editorSurveyTemplate.title,
      successMessage: editorSurveyTemplate.successMessage,
    };
  } else if (slug === "youtube-packaging" && !process.env.DATABASE_URL) {
    survey = {
      title: youtubePackagingSurveyTemplate.title,
      successMessage: youtubePackagingSurveyTemplate.successMessage,
    };
  } else {
    try {
      const { prisma } = await import("@/lib/prisma");
      survey = await prisma.survey.findUnique({
        where: { slug },
        select: { title: true, successMessage: true },
      });
    } catch (error) {
      if (slug === "editor") {
        console.warn("Using local editor success message because database is unavailable.", error);
        survey = {
          title: editorSurveyTemplate.title,
          successMessage: editorSurveyTemplate.successMessage,
        };
      } else if (slug === "youtube-packaging") {
        console.warn(
          "Using local YouTube packaging success message because database is unavailable.",
          error
        );
        survey = {
          title: youtubePackagingSurveyTemplate.title,
          successMessage: youtubePackagingSurveyTemplate.successMessage,
        };
      } else {
        throw error;
      }
    }
  }

  const message =
    survey?.successMessage ||
    "Спасибо за участие! Ваши ответы успешно отправлены.";

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden p-4">
      {/* Animated blob background */}
      <div className="animated-bg" aria-hidden="true">
        <div className="blob blob-hero-center" />
        <div className="blob blob-1" />
        <div className="blob blob-3" />
        <div className="blob blob-5" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-form animate-fade-scale p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50/80 backdrop-blur-sm">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <h1 className="mb-3 text-xl font-bold text-slate-900">
            {survey?.title || "Готово!"}
          </h1>
          <p className="whitespace-pre-wrap text-slate-600">{message}</p>
        </div>
      </div>
    </div>
  );
}
