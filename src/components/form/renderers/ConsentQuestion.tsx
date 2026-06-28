interface Props {
  question: { id: string; label: string; description?: string | null };
  value: boolean;
  onChange: (value: boolean) => void;
}

export default function ConsentQuestion({ question, value, onChange }: Props) {
  return (
    <div>
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-gray-300"
        />
        <div>
          <span className="text-base font-semibold leading-snug text-slate-900">
            {question.label}
          </span>
          {question.description && (
            <p className="mt-1 text-sm font-medium leading-relaxed text-slate-500">
              {question.description}
            </p>
          )}
        </div>
      </label>
    </div>
  );
}
