import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { QuizQuestion } from '@/types';

interface QuizCardProps {
  question: QuizQuestion;
  index: number;
  total: number;
  birdName: string;
  birdImage: string;
  onAnswer: (correct: boolean) => void;
}

export function QuizCard({
  question,
  index,
  total,
  birdName,
  birdImage,
  onAnswer,
}: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handlePick = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    onAnswer(i === question.correctIndex);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="lcd-text text-[11px] text-gb-ink/70">Frage {index + 1}/{total}</span>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-gb-ink">
          <img src={birdImage} alt="" className="h-8 w-8 object-contain" />
          {birdName} · {question.difficulty}
        </span>
      </div>
      <p className="pip2-text mb-3">{question.question}</p>
      <div className="space-y-2">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correctIndex;
          const isPicked = i === selected;
          let state = '';
          if (revealed && isCorrect) state = 'pip2-choice--correct';
          else if (revealed && isPicked && !isCorrect) state = 'pip2-choice--wrong';
          else if (isPicked) state = 'pip2-choice--selected';
          return (
            <button
              key={i}
              onClick={() => handlePick(i)}
              disabled={revealed}
              className={`pip2-choice transition-colors ${state}`}
            >
              <div className="flex items-center gap-2">
                <span className="lcd-text text-[10px] text-gb-ink/70 mt-[1px]">{String.fromCharCode(65 + i)}</span>
                {revealed && isCorrect && <Check size={14} className="text-[color:var(--pip-success)] shrink-0" />}
                {revealed && isPicked && !isCorrect && <X size={14} className="text-[color:var(--pip-danger)] shrink-0" />}
                <span className="text-[15px] leading-snug">{opt}</span>
                {revealed && isCorrect && <span className="ml-auto text-[13px] font-bold text-[color:var(--pip-success)]">Richtig</span>}
                {revealed && isPicked && !isCorrect && <span className="ml-auto text-[13px] font-bold text-[color:var(--pip-danger)]">Nicht richtig</span>}
              </div>
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="pip2-panel mt-3">
          <p className="pip2-text">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
