import { useEffect, useState } from 'react';

const SRC = '/ui/pips-trio-lauf.gif';
const PLAY_MS = 29 * 90 + 200;

type Crossing = {
  id: number;
  dir: 'ltr' | 'rtl';
  lane: number;
};

function nextCrossing(): Crossing {
  return {
    id: Date.now(),
    dir: Math.random() > 0.32 ? 'ltr' : 'rtl',
    lane: 6 + Math.round(Math.random() * 18),
  };
}

/** Anna, Jonas und Mira laufen ab und zu einmal über das LCD. */
export function PipsTrioWalk() {
  const [run, setRun] = useState<Crossing | null>(null);

  useEffect(() => {
    let cancelled = false;
    let waitTimer = 0;
    let hideTimer = 0;

    const schedule = (ms: number) => {
      waitTimer = window.setTimeout(() => {
        if (cancelled) return;
        const crossing = nextCrossing();
        setRun(crossing);
        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setRun(null);
          schedule(38000 + Math.random() * 42000);
        }, PLAY_MS);
      }, ms);
    };

    schedule(7000 + Math.random() * 8000);
    return () => {
      cancelled = true;
      window.clearTimeout(waitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!run) return null;

  return (
    <div className="pips-trio-layer" aria-hidden>
      <img
        key={run.id}
        src={`${SRC}?t=${run.id}`}
        alt=""
        draggable={false}
        className={`pips-trio-gif pips-trio-gif--${run.dir}`}
        style={{ bottom: run.lane }}
      />
    </div>
  );
}
