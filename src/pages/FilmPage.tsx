import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, RotateCcw, ScrollText } from 'lucide-react';
import { GameBoyShell } from '@/components/GameBoyShell';
import { VideoPlaceholder } from '@/components/VideoPlaceholder';
import { ChoiceButtons } from '@/components/ChoiceButtons';
import { CompanionSpeech } from '@/components/CompanionSpeech';
import { DebriefStation } from '@/components/DebriefStation';
import { WissensnestView } from '@/components/WissensnestView';
import { PipActionButton } from '@/components/pip2/PipActionButton';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';
import { CST_START_ID, cstNodes } from '@/data/cstNodes';
import { markModuleDone } from '@/lib/progress';
import {
  loadJourney,
  rememberDecision,
  rememberMove,
  rememberVisit,
  resetJourneyPosition,
} from '@/lib/journey';
import type { CstChoice } from '@/types';

export function FilmPage() {
  const navigate = useNavigate();
  const [currentId, setCurrentId] = useState(() => {
    const saved = loadJourney(CST_START_ID);
    return cstNodes[saved.currentNodeId] ? saved.currentNodeId : CST_START_ID;
  });
  const [history, setHistory] = useState<string[]>(() => loadJourney(CST_START_ID).history);
  const node = cstNodes[currentId];

  useEffect(() => {
    rememberVisit(currentId);
  }, [currentId]);

  const goTo = (id: string) => {
    const nextHistory = [...history, currentId];
    setHistory(nextHistory);
    setCurrentId(id);
    rememberMove(currentId, id, nextHistory);
  };

  const handleChoose = (choice: CstChoice) => {
    const nextHistory = [...history, currentId];
    setHistory(nextHistory);
    setCurrentId(choice.goTo);
    rememberDecision(currentId, choice.id, choice.goTo, nextHistory);
  };

  const handleNext = () => {
    if (node?.next) goTo(node.next);
  };

  const handleBack = () => {
    if (history.length === 0) {
      navigate('/');
      return;
    }
    const prev = history[history.length - 1];
    const nextHistory = history.slice(0, -1);
    setHistory(nextHistory);
    setCurrentId(prev);
    rememberMove(currentId, prev, nextHistory);
  };

  const handleRestart = () => {
    setHistory([]);
    setCurrentId(CST_START_ID);
    resetJourneyPosition(CST_START_ID);
    rememberVisit(CST_START_ID);
  };

  const handleFinish = () => {
    markModuleDone('film');
    navigate('/');
  };

  if (!node) {
    return (
      <GameBoyShell onB={() => navigate('/')}>
        <div className="p-4 text-center">
          <p className="text-[15px] font-extrabold text-gb-ink">Film nicht gefunden.</p>
        </div>
      </GameBoyShell>
    );
  }

  const isEnd = node.kind === 'end';

  return (
    <GameBoyShell
      onB={handleBack}
      onA={isEnd ? handleFinish : node.kind === 'debrief' || node.choices ? undefined : handleNext}
    >
      <div className="pip2-screen">
        <PipScreenHeader kicker="Filmstation" title={node.videoLabel} />
        {node.kind === 'debrief' ? (
          <DebriefStation node={node} onContinue={handleNext} />
        ) : node.videoSrc ? (
          <VideoPlaceholder label={node.videoLabel} title={node.title} src={node.videoSrc} />
        ) : null}
        {node.kind !== 'debrief' && node.companionTip && (
          <CompanionSpeech text={node.companionTip} size="sm" owlSize="sm" />
        )}
        {node.choices && (
          <ChoiceButtons choices={node.choices} onChoose={handleChoose} />
        )}
        {node.kind !== 'debrief' && !node.choices && !isEnd && node.next && (
          <PipActionButton
            onClick={handleNext}
            variant="primary"
            className="inline-flex items-center justify-center gap-2"
          >
            Weiter
            <ArrowRight size={16} />
          </PipActionButton>
        )}
        {isEnd && (
          <div className="space-y-2">
            <div className="pip2-panel">
              <p className="pip2-kicker mb-1">Geschafft</p>
              <p className="pip2-text">
                Dein Wissensnest ist die Sammlung aus diesem Fall. Daraus wird jetzt dein Kommunikations-Manga — zugleich Urkunde.
              </p>
            </div>
            <WissensnestView />
            <PipActionButton
              type="button"
              onClick={() => navigate('/manga')}
              variant="primary"
              className="inline-flex items-center justify-center gap-2"
            >
              <ScrollText size={16} /> Manga &amp; Urkunde
            </PipActionButton>
            <div className="flex gap-2">
              <PipActionButton
                onClick={handleRestart}
                className="flex-1 inline-flex items-center justify-center gap-1"
              >
                <RotateCcw size={14} /> Nochmal
              </PipActionButton>
              <PipActionButton
                onClick={handleFinish}
                variant="primary"
                className="flex-1 inline-flex items-center justify-center gap-1"
              >
                Fertig <ArrowRight size={14} />
              </PipActionButton>
            </div>
          </div>
        )}
      </div>
    </GameBoyShell>
  );
}
