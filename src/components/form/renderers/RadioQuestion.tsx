import { Label } from "@/components/ui/label";
import { Info } from "lucide-react";

interface Option {
  id: string;
  value: string;
  label: string;
}

interface Props {
  question: { id: string; label: string; description?: string | null; config?: Record<string, unknown> | null; options: Option[] };
  value: string;
  onChange: (value: string) => void;
}

export default function RadioQuestion({ question, value, onChange }: Props) {
  const layout = (question.config?.layout as string) || "vertical";
  const isWorkFormat = question.config?.variant === "work_format";
  const infoTitle = (question.config?.infoTitle as string) || "";
  const infoText = (question.config?.infoText as string) || "";

  return (
    <div>
      <Label className="text-base font-semibold leading-snug text-slate-900">
        {question.label}
      </Label>
      {question.description && !isWorkFormat && (
        <p className="mt-1 text-sm font-medium leading-relaxed text-slate-500">
          {question.description}
        </p>
      )}
      {isWorkFormat && (
        <div className="mt-3 rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
            <Info className="h-4 w-4" />
            {infoTitle}
          </div>
          <p className="text-sm font-medium leading-relaxed text-slate-700">
            {infoText}
          </p>
        </div>
      )}
      <div
        className={`mt-3 ${
          layout === "grid"
            ? "grid grid-cols-2 gap-2 sm:grid-cols-3"
            : "flex flex-col gap-2"
        }`}
      >
        {question.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`opt-btn ${value === opt.value ? "opt-btn-selected" : ""}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
