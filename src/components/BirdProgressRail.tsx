import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { JOURNEY_EVENT, loadJourney } from '@/lib/journey';
import { NEST_EVENT, NEST_STEPS, loadNest, nestCounts, nestStepIndex } from '@/lib/nest';
import { loadProgress } from '@/lib/progress';

const LEDS = 10;
const NEST_FULL = 16;

const LED_COLOR = [
  '#e03131',
  '#e8590c',
  '#f76707',
  '#fd7e14',
  '#f59f00',
  '#fab005',
  '#ffd43b',
  '#fab005',
  '#f59f00',
  '#e67700',
] as const;

function progressLeds(): number {
  const modules = Math.min(4, loadProgress().completedModules.length);
  const debriefs = Math.min(4, loadJourney().debriefsReached.length);
  return Math.min(LEDS, debriefs * 2 + Math.ceil(modules / 2));
}

function storageLeds(): number {
  return Math.min(LEDS, Math.round((nestCounts().total / NEST_FULL) * LEDS));
}

function LedRow({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="led-meter">
      <span className="led-meter-name lcd-text">{label}</span>
      <div className="led-meter-row" role="img" aria-label={`${label}: ${value} von ${LEDS}`}>
        {Array.from({ length: LEDS }, (_, index) => {
          const on = index < value;
          const edge = on && index === value - 1;
          return (
            <span
              key={index}
              className={`led-cell ${on ? 'is-on' : ''} ${edge ? 'is-edge' : ''}`}
              style={
                on
                  ? {
                      background: LED_COLOR[index],
                      boxShadow: `0 0 3px ${LED_COLOR[index]}`,
                      animationDuration: `${2.2 + (index % 5) * 0.35}s`,
                      animationDelay: `${index * 0.19}s`,
                    }
                  : undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}

function NestRail() {
  const navigate = useNavigate();
  const [step, setStep] = useState(() => nestStepIndex());
  const [total, setTotal] = useState(() => nestCounts().total);

  useEffect(() => {
    const refresh = () => {
      const nest = loadNest();
      setStep(nestStepIndex(nest));
      setTotal(nestCounts(nest).total);
    };
    refresh();
    window.addEventListener(NEST_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(NEST_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const current = NEST_STEPS[step];

  return (
    <div
      className="bird-rail"
      role="img"
      aria-label={`Wissensnest: ${current.label}, ${total} Einträge`}
    >
      <div className="bird-rail-frame nest-rail">
        {NEST_STEPS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`nest-rail-step ${index === step ? 'is-now' : ''} ${index < step ? 'is-done' : ''}`}
            onClick={() => navigate('/nest')}
            title={`${item.id}. ${item.label}`}
            aria-current={index === step ? 'step' : undefined}
          >
            <span className="nest-rail-num">{item.id}</span>
            <img src={item.src} alt="" draggable={false} />
            {index < NEST_STEPS.length - 1 ? <span className="nest-rail-arrow" aria-hidden /> : null}
          </button>
        ))}
      </div>
      <span className="bird-rail-label lcd-text">{current.label}</span>
    </div>
  );
}

export function BirdProgressRail() {
  const location = useLocation();
  const onNest = location.pathname === '/nest';
  const [progress, setProgress] = useState(() => progressLeds());
  const [storage, setStorage] = useState(() => storageLeds());

  useEffect(() => {
    const refresh = () => {
      setProgress(progressLeds());
      setStorage(storageLeds());
    };
    refresh();
    window.addEventListener(NEST_EVENT, refresh);
    window.addEventListener(JOURNEY_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(NEST_EVENT, refresh);
      window.removeEventListener(JOURNEY_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [location.pathname]);

  if (onNest) return <NestRail />;

  return (
    <div className="bird-rail">
      <div className="bird-rail-frame led-rail">
        <LedRow label="Fortschritt" value={progress} />
        <LedRow label="Wissensspeicher" value={storage} />
      </div>
    </div>
  );
}
