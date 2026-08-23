import type { CstChoice } from '@/types';

interface ChoiceButtonsProps {
  choices: CstChoice[];
  onChoose: (choice: CstChoice) => void;
  disabled?: boolean;
}

export function ChoiceButtons({ choices, onChoose, disabled }: ChoiceButtonsProps) {
  return (
    <div className="space-y-2">
      {choices.map((c, idx) => (
        <button
          key={c.id}
          disabled={disabled}
          onClick={() => onChoose(c)}
          className="pip2-choice"
        >
          <span className="inline-flex items-start gap-2">
            <span className="lcd-text text-[10px] text-gb-ink/70 mt-[2px]">{String.fromCharCode(65 + idx)}</span>
            <span className="text-[15px] leading-snug">{c.label}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
