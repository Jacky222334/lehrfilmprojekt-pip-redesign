import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GameBoyShell } from '@/components/GameBoyShell';
import {
  EAR_ICONS,
  EAR_LABELS,
  FOUR_EARS_ITEMS,
  type EarType,
  type FourEarsItem,
  type TetrominoShape,
} from '@/data/fourEars';

const BEST_KEY = 'pip-four-ears-best-v2';
type Difficulty = 'pip' | 'jordy' | 'eule';
const DIFFICULTY_CONFIG: Record<Difficulty, {
  label: string;
  seconds: number;
  startFallMs: number;
  minFallMs: number;
  missLimit: number;
}> = {
  pip: {
    label: '1 · PIP',
    seconds: 90,
    startFallMs: 6700,
    minFallMs: 3200,
    missLimit: 7,
  },
  jordy: {
    label: '2 · Dr. Jordy Rabe',
    seconds: 75,
    startFallMs: 6100,
    minFallMs: 2700,
    missLimit: 5,
  },
  eule: {
    label: '3 · Eule',
    seconds: 65,
    startFallMs: 5300,
    minFallMs: 2200,
    missLimit: 4,
  },
};
const EAR_KEYS: Record<EarType, string> = {
  sach: 'A',
  selbst: 'B',
  beziehung: 'C',
  appell: 'D',
};
const KEY_TO_EAR: Record<string, EarType> = {
  a: 'sach',
  '1': 'sach',
  b: 'selbst',
  '2': 'selbst',
  c: 'beziehung',
  '3': 'beziehung',
  d: 'appell',
  '4': 'appell',
};
const TETROMINO_CELLS: Record<TetrominoShape, Array<[number, number]>> = {
  I: [[1, 1], [1, 2], [1, 3], [1, 4]],
  O: [[1, 2], [1, 3], [2, 2], [2, 3]],
  T: [[1, 1], [1, 2], [1, 3], [2, 2]],
  L: [[1, 1], [2, 1], [2, 2], [2, 3]],
  J: [[1, 3], [2, 1], [2, 2], [2, 3]],
  S: [[1, 2], [1, 3], [2, 1], [2, 2]],
  Z: [[1, 1], [1, 2], [2, 2], [2, 3]],
};
const CORRECT_LINES = [
  'Sauber gehört!',
  'Ohr-tastisch!',
  'Kommunikations-Ninja!',
  'Das saß wie ein perfekt gedropptes T!',
  'Schulz von Thun gibt einen Pixel-Daumen!',
  'Treffer – die Ohrenstation jubelt!',
];
const WRONG_LINES = [
  'Knapp daneben – anderes Ohr, gleiche Station.',
  'Das Ohr war heute kurz in der Kaffeepause.',
  'Fast! Die Nachricht hatte einen kleinen Umweg.',
  'Kommunikationsknoten erkannt. Entwirren und weiter!',
];
const MISS_LINES = [
  'Plumps. Die Aussage liegt jetzt im Stationsflur.',
  'Zu spät – der Satz hat Bodenkontakt.',
  'Nachricht abgestürzt. Zum Glück nur digital.',
];

type Mode = 'idle' | 'running' | 'done';
type ResultState = 'neutral' | 'correct' | 'wrong' | 'miss';
type SoundKind = 'correct' | 'wrong' | 'miss' | 'combo' | 'start';
type CatchFx = { id: number; ear: EarType; combo: number };

function randomItem(prevId?: string): FourEarsItem {
  const pool = FOUR_EARS_ITEMS.filter((item) => item.id !== prevId);
  return pool[Math.floor(Math.random() * pool.length)] ?? FOUR_EARS_ITEMS[0];
}

function randomLine(lines: string[]) {
  return lines[Math.floor(Math.random() * lines.length)] ?? lines[0];
}

function chunkText(text: string) {
  const words = text.split(' ');
  const rows: string[] = [];
  let line = '';
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (next.length > 19 && line) {
      rows.push(line);
      line = word;
      return;
    }
    line = next;
  });
  if (line) rows.push(line);
  return rows.slice(0, 4);
}

function emptyCollection(): Record<EarType, number> {
  return { sach: 0, selbst: 0, beziehung: 0, appell: 0 };
}

function resultCopy(score: number, wrong: number, misses: number) {
  const total = score + wrong + misses;
  const accuracy = total ? Math.round((score / total) * 100) : 0;
  if (accuracy >= 90) return { title: 'Vier-Ohren-Virtuos:in', text: 'Du hörst sogar Subtext im Ultraschall.' };
  if (accuracy >= 75) return { title: 'Kommunikationsprofi', text: 'Sehr stark – nur wenige Sätze mussten umsteigen.' };
  if (accuracy >= 55) return { title: 'Ohr in Ausbildung', text: 'Solide! Noch eine Runde und die Ohren sind stationsreif.' };
  return { title: 'Akustischer Neustart', text: 'Kein Drama: Auch Ohren brauchen manchmal einen Reboot.' };
}

export function FourEarsGamePage() {
  const navigate = useNavigate();
  const [difficulty, setDifficulty] = useState<Difficulty>('pip');
  const [mode, setMode] = useState<Mode>('idle');
  const [secondsLeft, setSecondsLeft] = useState(DIFFICULTY_CONFIG.pip.seconds);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [misses, setMisses] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [current, setCurrent] = useState<FourEarsItem>(() => randomItem());
  const [fallPct, setFallPct] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [resultState, setResultState] = useState<ResultState>('neutral');
  const [selectedEar, setSelectedEar] = useState<EarType | null>(null);
  const [revealedEar, setRevealedEar] = useState<EarType | null>(null);
  const [collection, setCollection] = useState<Record<EarType, number>>(emptyCollection);
  const [burstId, setBurstId] = useState(0);
  const [catchFx, setCatchFx] = useState<CatchFx[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const [best, setBest] = useState<number>(() => {
    const raw = localStorage.getItem(BEST_KEY);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? n : 0;
  });
  const lockedRef = useRef(false);
  const fxTimersRef = useRef<number[]>([]);
  const scoreRef = useRef(score);
  const bestRef = useRef(best);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);
  useEffect(() => {
    bestRef.current = best;
  }, [best]);

  useEffect(() => {
    return () => {
      fxTimersRef.current.forEach((timer) => window.clearTimeout(timer));
      fxTimersRef.current = [];
    };
  }, []);

  const playSound = useCallback((kind: SoundKind) => {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext
        ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = audioContextRef.current ?? new AudioCtx();
      audioContextRef.current = ctx;
      const notes: Record<SoundKind, number[]> = {
        correct: [523, 659],
        combo: [523, 659, 784],
        wrong: [220, 175],
        miss: [145, 110],
        start: [330, 440, 660],
      };
      notes[kind].forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + index * 0.065;
        oscillator.type = kind === 'wrong' || kind === 'miss' ? 'square' : 'sine';
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.13);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.15);
      });
    } catch {
      // Audio feedback is progressive enhancement only.
    }
  }, [soundOn]);

  const activeDifficulty = DIFFICULTY_CONFIG[difficulty];
  const fallMs = useMemo(
    () => Math.max(activeDifficulty.minFallMs, activeDifficulty.startFallMs - score * 65 - combo * 35),
    [activeDifficulty.minFallMs, activeDifficulty.startFallMs, score, combo],
  );
  const level = Math.min(9, 1 + Math.floor(score / 4));
  const speedPct = Math.min(250, Math.round((activeDifficulty.startFallMs / fallMs) * 100));

  const nextItem = useCallback(() => {
    setCurrent((prev) => randomItem(prev.id));
    setFallPct(0);
    setResultState('neutral');
    setSelectedEar(null);
    setRevealedEar(null);
    lockedRef.current = false;
  }, []);

  const finish = useCallback(() => {
    setMode('done');
    const final = scoreRef.current;
    if (final > bestRef.current) {
      setBest(final);
      bestRef.current = final;
      localStorage.setItem(BEST_KEY, String(final));
    }
  }, []);

  useEffect(() => {
    if (mode !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          finish();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, finish]);

  useEffect(() => {
    if (mode !== 'running') return;
    const tick = 60;
    const increment = (tick / fallMs) * 100;
    const timer = window.setInterval(() => {
      setFallPct((value) => {
        const next = value + increment;
        if (next >= 100) {
          window.clearInterval(timer);
          if (!lockedRef.current) {
            lockedRef.current = true;
            setCombo(0);
            setResultState('miss');
            setFeedback(randomLine(MISS_LINES));
            playSound('miss');
              navigator.vibrate?.([40, 40, 80]);
            setMisses((currentMisses) => {
              const nextMisses = currentMisses + 1;
                if (nextMisses >= activeDifficulty.missLimit) {
                window.setTimeout(finish, 420);
              } else {
                window.setTimeout(nextItem, 650);
              }
              return nextMisses;
            });
          }
        }
        return Math.min(100, next);
      });
    }, tick);
    return () => window.clearInterval(timer);
  }, [mode, fallMs, finish, nextItem, playSound, activeDifficulty.missLimit]);

  const choose = useCallback((ear: EarType) => {
    if (mode !== 'running' || lockedRef.current) return;
    lockedRef.current = true;
    setSelectedEar(ear);
    setRevealedEar(current.ear);
    const isCorrect = current.ear === ear;

    if (isCorrect) {
      const nextCombo = combo + 1;
      setScore((value) => value + 1);
      setCombo(nextCombo);
      setMaxCombo((value) => Math.max(value, nextCombo));
      setCollection((value) => ({ ...value, [ear]: value[ear] + 1 }));
      setResultState('correct');
      setBurstId((value) => value + 1);
      const fxId = Date.now() + Math.floor(Math.random() * 10000);
      setCatchFx((value) => [...value, { id: fxId, ear, combo: nextCombo }]);
      const timer = window.setTimeout(() => {
        setCatchFx((value) => value.filter((entry) => entry.id !== fxId));
      }, 920);
      fxTimersRef.current.push(timer);
      setFeedback(`${randomLine(CORRECT_LINES)} ${EAR_ICONS[ear]} ${EAR_LABELS[ear]}${nextCombo >= 3 ? ` · ${nextCombo}× Combo!` : ''}`);
      playSound(nextCombo > 0 && nextCombo % 4 === 0 ? 'combo' : 'correct');
      navigator.vibrate?.(35);
    } else {
      setWrong((value) => value + 1);
      setCombo(0);
      setResultState('wrong');
      setFeedback(`${randomLine(WRONG_LINES)} Gemeint: ${EAR_ICONS[current.ear]} ${EAR_LABELS[current.ear]}.`);
      playSound('wrong');
      navigator.vibrate?.([70, 35, 70]);
    }
    window.setTimeout(nextItem, 720);
  }, [combo, current.ear, mode, nextItem, playSound]);

  useEffect(() => {
    if (mode !== 'running') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const ear = KEY_TO_EAR[event.key.toLowerCase()];
      if (ear) {
        event.preventDefault();
        choose(ear);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [choose, mode]);

  const start = () => {
    setMode('running');
    setSecondsLeft(activeDifficulty.seconds);
    setScore(0);
    scoreRef.current = 0;
    setWrong(0);
    setMisses(0);
    setCombo(0);
    setMaxCombo(0);
    setCollection(emptyCollection());
    setFallPct(0);
    setFeedback('');
    setResultState('neutral');
    setSelectedEar(null);
    setRevealedEar(null);
    setCatchFx([]);
    lockedRef.current = false;
    setCurrent(randomItem());
    playSound('start');
  };

  const totalAnswers = score + wrong + misses;
  const accuracy = totalAnswers ? Math.round((score / totalAnswers) * 100) : 100;
  const endResult = resultCopy(score, wrong, misses);

  return (
    <GameBoyShell onB={() => navigate('/')} onA={mode === 'idle' ? start : undefined}>
      <div className={`pip2-screen four-ears-game is-${resultState}`}>
        <header className="pip2-panel four-ears-header">
          <div>
            <p className="pip2-kicker">Mini-Spiel · Hör genau hin</p>
            <h1 className="pip2-title text-[18px]">Vier-Ohren-Tetris</h1>
          </div>
          <button
            type="button"
            className="four-ears-sound"
            onClick={() => setSoundOn((value) => !value)}
            aria-label={soundOn ? 'Sound ausschalten' : 'Sound einschalten'}
            title={soundOn ? 'Sound aus' : 'Sound an'}
          >
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </header>

        {mode === 'idle' && (
          <section className="pip2-panel four-ears-intro">
            <p className="four-ears-lead">
              Fang die fallenden Satz-Bausteine mit dem richtigen Ohr. Richtige Treffer
              landen in deiner Sammlung – Combos bringen die Station zum Leuchten.
            </p>
            <div className="four-ears-howto" aria-label="Die vier Ohren">
              {(Object.keys(EAR_LABELS) as EarType[]).map((ear) => (
                <span key={ear} className={`four-ears-howto-chip is-${ear}`}>
                  <b>{EAR_ICONS[ear]}</b> {EAR_LABELS[ear]}
                </span>
              ))}
            </div>
            <div className="four-ears-difficulty" role="group" aria-label="Schwierigkeitsgrad">
              {(Object.keys(DIFFICULTY_CONFIG) as Difficulty[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`four-ears-difficulty-btn ${difficulty === key ? 'is-active' : ''}`}
                  onClick={() => setDifficulty(key)}
                >
                  {DIFFICULTY_CONFIG[key].label}
                </button>
              ))}
            </div>
            <div className="four-ears-start-meta">
              <span>⏱ {activeDifficulty.seconds} Sek.</span>
              <span>💥 max. {activeDifficulty.missLimit} Drops</span>
              <span>🏆 Bestwert {best}</span>
            </div>
            <button type="button" onClick={start} className="pip2-btn pip2-btn--primary w-full">
              <Sparkles size={17} /> Ohren auf – los!
            </button>
            <p className="four-ears-keyhint">Tastatur: A–D oder 1–4</p>
          </section>
        )}

        {mode !== 'idle' && (
          <>
            <section className="four-ears-hud" aria-label="Spielstand">
              <div><small>Zeit</small><strong>{secondsLeft}s</strong></div>
              <div><small>Treffer</small><strong>{score}</strong></div>
              <div><small>Combo</small><strong>{combo}×</strong></div>
              <div><small>Level</small><strong>{level}</strong></div>
              <div><small>Genau</small><strong>{accuracy}%</strong></div>
              <div><small>Speed</small><strong>{speedPct}%</strong></div>
              <div><small>Drops</small><strong>{misses}/{activeDifficulty.missLimit}</strong></div>
            </section>
            <div className="four-ears-timebar" aria-hidden="true">
              <span style={{ width: `${(secondsLeft / activeDifficulty.seconds) * 100}%` }} />
            </div>

            <div className="four-ears-dropzone" role="region" aria-label="Fallender Tetris-Satzbaustein">
              <div className="four-ears-scanlines" />
              <div className="four-ears-floor"><span>DROP ZONE</span></div>
              {combo >= 3 && <div className="four-ears-combo"><Sparkles size={13} /> {combo}× COMBO</div>}
              {catchFx.map((fx) => (
                <div key={fx.id} className={`four-ears-catch-fx to-${fx.ear}`}>
                  +1 {EAR_ICONS[fx.ear]}{fx.combo >= 3 ? ` · ${fx.combo}×` : ''}
                </div>
              ))}
              {resultState === 'correct' && Array.from({ length: 14 }, (_, index) => (
                <i
                  key={`${burstId}-${index}`}
                  className="four-ears-particle"
                  style={{
                    '--particle-x': `${(index % 7 - 3) * 20}px`,
                    '--particle-y': `${-35 - (index % 5) * 12}px`,
                    '--particle-delay': `${(index % 4) * 28}ms`,
                  } as React.CSSProperties}
                />
              ))}
              <article
                className={`four-ears-piece shape-${current.shape} is-${resultState}`}
                style={{ top: `${Math.min(79, (fallPct / 100) * 79)}%` }}
              >
                <div className="four-ears-tetromino" aria-hidden="true">
                  {TETROMINO_CELLS[current.shape].map(([row, column], index) => (
                    <span key={index} style={{ gridRow: row, gridColumn: column }} />
                  ))}
                </div>
                <p className="sr-only">{current.text}</p>
                <div className="four-ears-piece-lines" aria-hidden="true">
                  {chunkText(current.text).map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
                <small>Form {current.shape}</small>
              </article>
            </div>

            <div className="four-ears-grid" aria-label="Antwortmöglichkeiten">
              {(Object.keys(EAR_LABELS) as EarType[]).map((ear) => {
                const isPickedWrong = selectedEar === ear && resultState === 'wrong';
                const isTarget = revealedEar === ear && resultState !== 'neutral';
                return (
                  <button
                    key={ear}
                    type="button"
                    onClick={() => choose(ear)}
                    disabled={mode !== 'running' || lockedRef.current}
                    className={[
                      'four-ears-bin',
                      `four-ears-bin--${ear}`,
                      isPickedWrong ? 'is-wrong' : '',
                      isTarget ? 'is-correct' : '',
                      resultState === 'correct' && isTarget ? 'is-hit' : '',
                    ].join(' ')}
                  >
                    <span className="four-ears-bin-key">{EAR_KEYS[ear]}</span>
                    <span className="four-ears-bin-icon">{EAR_ICONS[ear]}</span>
                    <span className="four-ears-bin-copy">
                      <b>{EAR_LABELS[ear]}</b>
                      <small>{collection[ear]} gesammelt</small>
                    </span>
                    <span className="four-ears-stack" aria-hidden="true">
                      {Array.from({ length: Math.min(6, collection[ear]) }, (_, index) => <i key={index} />)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className={`four-ears-feedback is-${resultState}`} aria-live="polite">
              <p>{feedback || 'Klick auf das passende Ohr, bevor der Baustein unten aufschlägt.'}</p>
              {resultState !== 'neutral' && <small>{current.hint}</small>}
            </div>
          </>
        )}

        {mode === 'done' && (
          <section className="pip2-panel four-ears-result">
            <Trophy size={26} aria-hidden="true" />
            <div>
              <p className="pip2-kicker">Runde beendet</p>
              <h2>{endResult.title}</h2>
              <p>{endResult.text}</p>
              <p className="four-ears-difficulty-result">Schwierigkeitsgrad: {activeDifficulty.label}</p>
            </div>
            <dl>
              <div><dt>Treffer</dt><dd>{score}</dd></div>
              <div><dt>Genauigkeit</dt><dd>{accuracy}%</dd></div>
              <div><dt>Beste Combo</dt><dd>{maxCombo}×</dd></div>
              <div><dt>Bestwert</dt><dd>{Math.max(best, score)}</dd></div>
            </dl>
            <div className="four-ears-result-actions">
              <button type="button" onClick={start} className="pip2-btn pip2-btn--primary">Nochmal!</button>
              <button type="button" onClick={() => navigate('/')} className="pip2-btn">Zurück</button>
            </div>
          </section>
        )}
      </div>
    </GameBoyShell>
  );
}
