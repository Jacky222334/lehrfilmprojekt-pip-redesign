import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Headphones } from 'lucide-react';
import type { PodcastEpisode } from '@/types';
import { rememberPodcastHeard } from '@/lib/journey';
import { spokenText, SPEAKER_LABELS, transcriptLines } from '@/data/podcastScripts';

interface PodcastPlayerProps {
  episode: PodcastEpisode;
  note?: string;
  className?: string;
}

export function PodcastPlayer({ episode, note, className }: PodcastPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const lines = transcriptLines(episode);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    setFailed(false);
    setPlaying(false);
    setProgress(0);
    setShowTranscript(false);
    const onErr = () => setFailed(true);
    const onEnded = () => {
      setPlaying(false);
      rememberPodcastHeard(episode.id);
    };
    const onTime = () => {
      if (a.duration > 0) setProgress(a.currentTime / a.duration);
    };
    a.addEventListener('error', onErr);
    a.addEventListener('ended', onEnded);
    a.addEventListener('timeupdate', onTime);
    return () => {
      a.pause();
      a.removeEventListener('error', onErr);
      a.removeEventListener('ended', onEnded);
      a.removeEventListener('timeupdate', onTime);
    };
  }, [episode.audioSrc, episode.id]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a || failed) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setFailed(true));
    }
  };

  return (
    <div className={`space-y-3${className ? ` ${className}` : ''}`}>
      <div className="rounded-lg border-2 border-gb-ink/40 bg-gb-lcdBgDark/20 p-3">
        {episode.coverSrc ? (
          <img
            src={episode.coverSrc}
            alt={episode.coverAlt ?? ''}
            className="mb-3 block w-full max-h-72 rounded-md border-2 border-gb-ink/30 bg-gb-lcdBgDark/10 object-contain"
          />
        ) : null}
        <div className="flex items-center gap-2 mb-2">
          <Headphones size={18} className="text-gb-ink" />
          <div>
            <div className="lcd-text text-[13px] text-gb-ink">{episode.series}</div>
            <div className="text-[15px] text-gb-ink/80">{episode.title}</div>
          </div>
        </div>
        <p className="text-[15px] text-gb-ink/70 leading-snug mb-3">{episode.description}</p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            disabled={failed}
            aria-label={playing ? `${episode.title} anhalten` : `${episode.title} abspielen`}
            className="shrink-0 w-11 h-11 rounded-full border-2 border-gb-ink bg-gb-lcdBgDark/40 flex items-center justify-center active:translate-y-0.5 transition-transform disabled:opacity-40"
          >
            {playing ? <Pause size={18} className="text-gb-ink" /> : <Play size={18} className="text-gb-ink" />}
          </button>
          <div className="flex-1">
            <div className="lcd-text text-[11px] text-gb-ink/70">{episode.duration}</div>
            <progress
              className="mt-1 block w-full h-2 overflow-hidden rounded-full podcast-progress"
              value={progress}
              max={1}
              aria-label="Wiedergabefortschritt"
            />
          </div>
        </div>
        <audio ref={audioRef} src={episode.audioSrc} preload="metadata" className="sr-only" />
        {failed && (
          <p className="mt-2 lcd-text text-[11px] text-gb-accent" role="alert">
            Audio fehlt oder lädt nicht. Datei unter public/podcast/ ablegen.
          </p>
        )}
        {lines.length > 0 ? (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setShowTranscript((open) => !open)}
              aria-expanded={showTranscript}
              className="lcd-text text-[10px] text-gb-ink underline"
            >
              {showTranscript ? 'Transkript verbergen' : 'Transkript anzeigen'}
            </button>
            {showTranscript ? (
              <ol className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                {lines.map((line, index) => {
                  const spoken = spokenText(line.text);
                  if (!spoken) return null;
                  return (
                    <li key={`${line.speaker}-${index}`}>
                      <p className="lcd-text text-[9px] text-gb-ink/60">
                        {SPEAKER_LABELS[line.speaker] ?? line.speaker}
                      </p>
                      <p className="text-[13px] text-gb-ink leading-snug">{spoken}</p>
                    </li>
                  );
                })}
              </ol>
            ) : null}
          </div>
        ) : null}
      </div>
      {note && (
        <div className="rounded-md border-2 border-gb-ink/30 bg-gb-lcdBgDark/20 px-3 py-2">
          <span className="lcd-text text-[11px] text-gb-ink/70">Kapitel-Hinweis</span>
          <p className="text-[15px] text-gb-ink/80 mt-1">{note}</p>
        </div>
      )}
    </div>
  );
}
