import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CompanionSpeech } from './CompanionSpeech';
import { PodcastPlayer } from './PodcastPlayer';
import { podcastEpisodes } from '@/data/podcast';
import { loadReflection, saveReflection } from '@/lib/reflections';
import { rememberDebrief } from '@/lib/journey';
import { FeatherPick } from './FeatherPick';
import type { CstNode } from '@/types';

interface DebriefStationProps {
  node: CstNode;
  onContinue: () => void;
}

type Phase = 'reflect' | 'listen' | 'takeaway' | 'nest';

const MIN = 8;

export function DebriefStation({ node, onContinue }: DebriefStationProps) {
  const debrief = node.debrief;
  const [phase, setPhase] = useState<Phase>('reflect');
  const [text, setText] = useState('');
  const [transfer, setTransfer] = useState('');

  useEffect(() => {
    setPhase('reflect');
    setText(loadReflection(node.id));
    setTransfer(loadReflection(`${node.id}__transfer`));
  }, [node.id]);

  if (!debrief) return null;

  const episode = podcastEpisodes.find((item) => item.id === debrief.episodeId);
  const recalled = debrief.recallFrom ? loadReflection(debrief.recallFrom) : '';
  const ready = text.trim().length >= MIN;
  const transferReady = !debrief.transferQuestion || transfer.trim().length >= MIN;

  const lockIn = () => {
    if (!ready) return;
    saveReflection(node.id, text);
    rememberDebrief(node.id);
    setPhase('listen');
  };

  const lockTransfer = () => {
    if (!transferReady) return;
    if (debrief.transferQuestion) {
      saveReflection(`${node.id}__transfer`, transfer);
    }
    setPhase('nest');
  };

  if (phase === 'reflect') {
    return (
      <div className="space-y-3">
        <CompanionSpeech
          text="Zuerst Ihr Urteil. Der Podcast kommt danach — keine Musterlösung vorher."
          size="sm"
          owlSize="md"
        />
        {recalled ? (
          <div className="pip2-panel">
            <p className="pip2-kicker mb-1">
              {debrief.recallLabel ?? 'Frühere Antwort'}
            </p>
            <p className="pip2-text">{recalled}</p>
          </div>
        ) : null}
        <div className="pip2-panel">
          <p className="pip2-kicker mb-1">Ihre Beobachtung</p>
          <p className="pip2-text">{debrief.question}</p>
        </div>
        <div className="flex items-end gap-2">
          <img
            src="/ui/pip-anna.png"
            alt=""
            width={52}
            height={52}
            draggable={false}
            className="shrink-0 pixelated w-[52px] h-[52px] object-contain"
          />
          <label className="block min-w-0 flex-1">
            <span className="pip2-kicker">Ihr Satz</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="Ein konkreter Satz — nicht «ich wäre empathischer»."
              className="pip2-field mt-1 placeholder:text-gb-ink/40"
            />
          </label>
        </div>
        <p className="lcd-text text-[9px] text-gb-ink/50 leading-relaxed">
          Wird nur auf diesem Gerät gespeichert. Keine Note, kein Vergleich.
        </p>
        <button
          type="button"
          onClick={lockIn}
          disabled={!ready}
          aria-label="Reflexion speichern und Debriefing öffnen"
          className="pip2-btn pip2-btn--primary w-full"
        >
          <span>Weiter zum Debriefing</span>
        </button>
      </div>
    );
  }

  if (phase === 'listen') {
    return (
      <div className="space-y-3">
        <div className="pip2-panel">
          <p className="pip2-kicker mb-1">Ihr Urteil</p>
          <p className="pip2-text">{text.trim()}</p>
        </div>
        <p className="pip2-kicker">Eule, Mia, Jonas &amp; Lea diskutieren</p>
        {episode ? (
          <PodcastPlayer episode={episode} />
        ) : (
          <p className="lcd-text text-[11px] text-gb-accent">Podcastdatei fehlt.</p>
        )}
        <button
          type="button"
          onClick={() => setPhase('takeaway')}
          aria-label="Zum Merksatz weitergehen"
          className="pip2-btn pip2-btn--primary w-full"
        >
          <span>Weiter zum Merksatz</span>
        </button>
      </div>
    );
  }

  if (phase === 'takeaway') {
    return (
    <div className="space-y-3">
      <div className="pip2-panel">
        <p className="pip2-kicker mb-1">Merksatz</p>
        <p className="pip2-text">{debrief.merksatz}</p>
      </div>
      {debrief.transferQuestion ? (
        <div className="space-y-2">
          <div className="pip2-panel">
            <p className="pip2-kicker mb-1">Jetzt Sie</p>
            <p className="pip2-text">{debrief.transferQuestion}</p>
          </div>
          <label className="block">
            <span className="pip2-kicker">Konkrete Formulierung</span>
            <textarea
              value={transfer}
              onChange={(e) => setTransfer(e.target.value)}
              rows={3}
              placeholder="Was würden Sie jetzt konkret sagen?"
              className="pip2-field mt-1 placeholder:text-gb-ink/40"
            />
          </label>
        </div>
      ) : null}
      <button
        type="button"
        onClick={lockTransfer}
        disabled={!transferReady}
        aria-label="Zu den Wissensfedern weitergehen"
        className="pip2-btn pip2-btn--primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-40"
      >
        <span>Weiter zu den Federn</span>
        <ArrowRight size={16} />
      </button>
    </div>
    );
  }

  return <FeatherPick nodeId={node.id} onContinue={onContinue} />;
}
