import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GameBoyShell } from '@/components/GameBoyShell';
import { TrainingChat } from '@/components/TrainingChat';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';
import { trainingScenarios } from '@/data/trainingScenarios';
import { markModuleDone, setTrainingScore } from '@/lib/progress';
import type { TrainingPhaseStatus, TrainingScenario } from '@/types';

export function TrainingPage() {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<TrainingScenario | null>(null);

  const handleFinish = useCallback(
    (totalScore: number, maxScore: number, _phaseResults: TrainingPhaseStatus[]) => {
      void _phaseResults;
      if (scenario) {
        setTrainingScore(scenario.id, totalScore, maxScore);
      }
      markModuleDone('agent');
    },
    [scenario],
  );

  const handleBack = useCallback(() => {
    if (scenario) {
      setScenario(null);
      return;
    }
    navigate('/');
  }, [navigate, scenario]);

  if (!scenario) {
    return (
      <GameBoyShell onB={handleBack}>
        <div className="pip2-screen">
          <PipScreenHeader kicker="Trainingsstation" title="Wähle ein Gespräch" />
          <div className="space-y-2">
            {trainingScenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenario(item)}
                className="pip2-choice"
              >
                <span className="text-[15px] font-extrabold">{item.title}</span>
                <p className="mt-1 text-[13px] leading-snug text-gb-ink/75">{item.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </GameBoyShell>
    );
  }

  return (
    <GameBoyShell onB={handleBack} lcdScroll={false}>
      <div className="flex flex-col h-full min-h-0 overflow-hidden">
        <div className="px-3 py-2 border-b border-gb-ink/20 shrink-0 bg-[color:var(--pip-card-bg)]">
          <p className="pip2-kicker">Training aktiv</p>
          <p className="text-[14px] font-extrabold text-gb-ink">{scenario.title}</p>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden">
          <TrainingChat scenario={scenario} onFinish={handleFinish} onExit={handleBack} />
        </div>
      </div>
    </GameBoyShell>
  );
}
