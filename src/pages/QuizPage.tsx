import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import { GameBoyShell } from '@/components/GameBoyShell';
import { QuizCard } from '@/components/QuizCard';
import { CompanionSpeech } from '@/components/CompanionSpeech';
import { PipActionButton } from '@/components/pip2/PipActionButton';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';
import { quizQuestions } from '@/data/quizQuestions';
import { setQuizScore, markModuleDone } from '@/lib/progress';
import type { QuizDifficulty, QuizQuestion } from '@/types';

interface QuizLevel {
  id: QuizDifficulty;
  label: string;
  birdName: string;
  birdImage: string;
  description: string;
}

const QUIZ_LEVELS: QuizLevel[] = [
  {
    id: 'leicht',
    label: 'Leicht',
    birdName: 'Anna',
    birdImage: '/ui/pip-anna.png',
    description: 'Grundlagen erkennen',
  },
  {
    id: 'mittel',
    label: 'Mittel',
    birdName: 'Jonas',
    birdImage: '/ui/pip-jonas.png',
    description: 'Gespräche einordnen',
  },
  {
    id: 'schwer',
    label: 'Schwer',
    birdName: 'Mira',
    birdImage: '/ui/pip-mira.png',
    description: 'Haltung reflektieren',
  },
];

const QUESTIONS_PER_ROUND = 10;

export function QuizPage() {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<QuizLevel | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const selectLevel = (level: QuizLevel) => {
    const levelQuestions = quizQuestions
      .filter((question) => question.difficulty === level.id)
      .slice(0, QUESTIONS_PER_ROUND);
    setSelectedLevel(level);
    setQuestions(levelQuestions);
    setCurrent(0);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleAnswer = (correct: boolean) => {
    if (correct) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      setFinished(true);
      setQuizScore(correctCount, questions.length);
      markModuleDone('quiz');
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleLevelSelect = () => {
    setSelectedLevel(null);
    setQuestions([]);
    setCurrent(0);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleBack = () => navigate('/');
  const scoreRatio = questions.length > 0 ? correctCount / questions.length : 0;
  const trophy = scoreRatio >= 0.8
    ? { name: 'Goldpokal', color: 'text-amber-500' }
    : scoreRatio >= 0.5
      ? { name: 'Silberpokal', color: 'text-slate-400' }
      : { name: 'Bronzepokal', color: 'text-orange-700' };

  return (
    <GameBoyShell
      onB={selectedLevel ? handleLevelSelect : handleBack}
      onA={selectedLevel && !finished ? handleNext : undefined}
    >
      <div className="pip2-screen">
        {!selectedLevel && (
          <>
            <PipScreenHeader kicker="Quizstation" title="Wähle deinen Schwierigkeitsgrad" />
            <p className="pip2-text">
              Jede Stufe hat eine Vogelfigur als Begleitung. Eine Runde umfasst {QUESTIONS_PER_ROUND} Fragen.
            </p>
            <div className="space-y-2">
              {QUIZ_LEVELS.map((level) => {
                const count = quizQuestions.filter((question) => question.difficulty === level.id).length;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => selectLevel(level)}
                    className="pip2-choice flex items-center gap-3"
                  >
                    <img
                      src={level.birdImage}
                      alt={level.birdName}
                      className="h-14 w-14 shrink-0 object-contain"
                    />
                    <span className="min-w-0">
                      <span className="block text-[16px] font-black">
                        {level.label} · {level.birdName}
                      </span>
                      <span className="block text-[13px] font-semibold text-gb-ink/70">
                        {level.description} · {count} Fragen im Pool
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {selectedLevel && !finished && questions.length > 0 && (
          <>
            <PipScreenHeader
              kicker={`${selectedLevel.label} · Team ${selectedLevel.birdName}`}
              title="Check dein Gesprächswissen"
            />
            <QuizCard
              key={questions[current].id}
              question={questions[current]}
              index={current}
              total={questions.length}
              birdName={selectedLevel.birdName}
              birdImage={selectedLevel.birdImage}
              onAnswer={handleAnswer}
            />
            <PipActionButton
              onClick={handleNext}
              variant="primary"
              className="w-full inline-flex items-center justify-center gap-2"
            >
              {current + 1 < questions.length ? 'Weiter' : 'Ergebnis'} <ArrowRight size={16} />
            </PipActionButton>
          </>
        )}
        {selectedLevel && finished && (
          <div className="space-y-3">
            <div className="pip2-panel text-center">
              <div className="flex items-end justify-center gap-2">
                <img
                  src={selectedLevel.birdImage}
                  alt={selectedLevel.birdName}
                  className="h-16 w-16 object-contain"
                />
                <Trophy size={54} className={trophy.color} fill="currentColor" />
              </div>
              <p className="mt-1 text-[17px] font-black text-gb-ink">
                {selectedLevel.birdName} überreicht dir den {trophy.name}!
              </p>
              <div className="lcd-text text-[15px] text-gb-ink">
                {correctCount} / {questions.length}
              </div>
              <p className="pip2-text mt-2">
                {correctCount === questions.length
                  ? 'Alles richtig — Pip ist beeindruckt.'
                  : correctCount >= questions.length / 2
                    ? 'Gut gemacht. Schau dir die Erklärungen nochmal an.'
                    : 'Übung macht die Meister. Versuchs nochmal.'}
              </p>
            </div>
            <CompanionSpeech
              text={correctCount === questions.length ? 'Stark! Weiter so.' : 'Bleib dran — wiederholen hilft.'}
              size="sm"
              owlSize="sm"
            />
            <div className="flex gap-2">
              <PipActionButton
                onClick={handleRestart}
                className="flex-1"
              >
                Nochmal
              </PipActionButton>
              <PipActionButton
                onClick={handleLevelSelect}
                variant="primary"
                className="flex-1"
              >
                Stufe wählen
              </PipActionButton>
            </div>
          </div>
        )}
      </div>
    </GameBoyShell>
  );
}
