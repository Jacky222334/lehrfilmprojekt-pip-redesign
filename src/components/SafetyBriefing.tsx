import { useState } from 'react';
import { openPipCare } from '@/data/careContacts';

export type SafetyPhase = 'idle' | 'object' | 'back';

interface SafetyBriefingProps {
  onContinue?: () => void;
}

export function SafetyBriefing({ onContinue }: SafetyBriefingProps) {
  const [phase, setPhase] = useState<SafetyPhase>('idle');
  const flipped = phase === 'back';

  return (
    <section className="safety-check" aria-label="Safety First">
      <div className="safety-check-hatch" aria-hidden />
      <p className="safety-check-kicker">Safety First</p>
      {phase === 'idle' ? (
        <>
          <p className="safety-check-lead">
            Wie am Flughafen: erst die Safety Instruction, dann geht&apos;s weiter.
          </p>
          <button type="button" className="home-cta-btn safety-check-btn" onClick={() => setPhase('object')}>
            Safety Instruction
          </button>
        </>
      ) : (
        <>
          <p className="safety-check-lead">
            Der Beringungsring. Für Vögel der wichtigste Gegenstand — ohne ihn kein Zurückfinden.
          </p>
          <button
            type="button"
            className={`safety-ring${flipped ? ' is-flipped' : ''}`}
            onClick={() => (flipped ? openPipCare() : setPhase('back'))}
            aria-label={flipped ? 'SOS öffnen' : 'Rücken des Beringungsrings zeigen'}
          >
            <span className="safety-ring-inner">
              <span className="safety-ring-face safety-ring-front">
                <RingFront />
              </span>
              <span className="safety-ring-face safety-ring-back">
                <RingBack />
              </span>
            </span>
          </button>
          {flipped ? (
            <>
              <p className="safety-check-note">
                Auf der Rückseite steht, wohin du dich wendest. SOS bleibt oben erreichbar.
              </p>
              <button type="button" className="home-cta-btn safety-check-btn" onClick={() => onContinue?.()}>
                Verstanden
              </button>
            </>
          ) : (
            <button type="button" className="home-cta-btn safety-check-btn" onClick={() => setPhase('back')}>
              Rücken zeigen
            </button>
          )}
        </>
      )}
    </section>
  );
}

function RingFront() {
  return (
    <svg viewBox="0 0 160 110" className="safety-ring-svg" aria-hidden>
      <ellipse cx="80" cy="58" rx="58" ry="38" fill="#8a9aa8" />
      <ellipse cx="80" cy="56" rx="58" ry="38" fill="#c5d0d8" />
      <ellipse cx="80" cy="56" rx="38" ry="24" fill="#b8d4ee" />
      <ellipse cx="80" cy="56" rx="58" ry="38" fill="none" stroke="#3a4650" strokeWidth="7" />
      <ellipse cx="80" cy="54" rx="54" ry="34" fill="none" stroke="#e8eef2" strokeWidth="2" opacity="0.7" />
      <path d="M28 56 A52 34 0 0 1 132 56" fill="none" stroke="#0054A6" strokeWidth="5" />
      <text x="80" y="24" textAnchor="middle" className="safety-ring-stamp">
        PIP
      </text>
      <text x="80" y="102" textAnchor="middle" className="safety-ring-stamp safety-ring-stamp--sm">
        HELVETIA
      </text>
    </svg>
  );
}

function RingBack() {
  return (
    <svg viewBox="0 0 160 110" className="safety-ring-svg" aria-hidden>
      <rect x="10" y="18" width="140" height="74" rx="8" fill="#9aa7b0" />
      <rect x="14" y="22" width="132" height="66" rx="6" fill="#d7dee4" />
      <text x="80" y="42" textAnchor="middle" className="safety-ring-stamp">
        INNENSEITE
      </text>
      <text x="80" y="62" textAnchor="middle" className="safety-ring-stamp safety-ring-stamp--sm">
        BEI FUND → SOS
      </text>
      <text x="80" y="80" textAnchor="middle" className="safety-ring-stamp safety-ring-stamp--sm">
        KUMMERKNOPF
      </text>
    </svg>
  );
}
