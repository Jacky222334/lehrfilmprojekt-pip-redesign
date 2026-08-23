import { X } from 'lucide-react';
import { pipAbout } from '@/data/aboutPip';

interface CrewShowcaseModalProps {
  open: boolean;
  onClose: () => void;
}

const REAL_CREW_BIRDS = [
  '/ui/pip-anna.png',
  '/ui/pip-jonas.png',
  '/ui/pip-mira.png',
  '/ui/pips/pip-doctor.gif',
  '/ui/pips/pip-sing.gif',
  '/ui/pips/pip-walk.gif',
  '/ui/pips/pip-hop.gif',
  '/ui/pips/pip-fly.gif',
  '/ui/pips/pip-eat.gif',
] as const;

const GAME_CREW = [
  {
    name: 'Anna',
    role: 'PIP-Team: beobachtet, fragt nach, reflektiert.',
    img: '/ui/pip-anna.png',
  },
  {
    name: 'Jonas',
    role: 'PIP-Team: analysiert Gesprächsverlauf und Optionen.',
    img: '/ui/pip-jonas.png',
  },
  {
    name: 'Mira',
    role: 'PIP-Team: achtet auf Struktur und Verständlichkeit.',
    img: '/ui/pip-mira.png',
  },
  {
    name: 'Dr. Jordy',
    role: 'Begleitet den Einstieg in die Flugroute durch den Fall.',
    img: '/ui/stat-federn.png',
  },
  {
    name: 'Professor Eule',
    role: 'Mentorin: ordnet ein, motiviert und gibt Take-off-Impulse.',
    img: '/ui/eule/eule-intro.gif',
  },
] as const;

export function CrewShowcaseModal({ open, onClose }: CrewShowcaseModalProps) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-gb-ink/80 flex flex-col lcd-scroll overflow-y-auto overscroll-contain">
      <div className="sticky top-0 bg-gb-ink px-3 py-2 flex items-center justify-between shrink-0">
        <span className="lcd-text text-[13px] text-gb-lcdBg">PIP! Crew</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Schliessen"
          className="text-gb-lcdBg active:translate-y-0.5 transition-transform"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-3 space-y-3 pb-5">
        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">1) Echte Crew</p>
          <p className="text-[13px] text-gb-lcdBg/80 mb-2 leading-snug">
            Mitwirkende aus Dreh und Produktion, vorgestellt mit Vogelportraits.
          </p>
          <ul className="space-y-2.5">
            {[...pipAbout.cast, ...pipAbout.crew].map((row, index) => (
              <li key={`${row.role}-${row.name}`} className="flex gap-2.5 items-start">
                <img
                  src={REAL_CREW_BIRDS[index % REAL_CREW_BIRDS.length]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-11 h-11 rounded-md border border-gb-lcdBgDark/60 object-cover bg-gb-lcdBg/10 shrink-0"
                />
                <div>
                  <p className="text-[14px] text-gb-lcdBg leading-snug">{row.name}</p>
                  <p className="text-[12px] text-gb-lcdBg/70 leading-snug">{row.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">2) Crew im Spiel</p>
          <p className="text-[13px] text-gb-lcdBg/80 mb-2 leading-snug">
            Die Vogelcrew in der App: Take-off, Fallarbeit und Reflexion.
          </p>
          <ul className="space-y-2.5">
            {GAME_CREW.map((row) => (
              <li key={row.name} className="flex gap-2.5 items-start">
                <img
                  src={row.img}
                  alt={`Vogelbild ${row.name}`}
                  draggable={false}
                  className="w-11 h-11 rounded-md border border-gb-lcdBgDark/60 object-cover bg-gb-lcdBg/10 shrink-0"
                />
                <div>
                  <p className="text-[14px] text-gb-lcdBg leading-snug">{row.name}</p>
                  <p className="text-[12px] text-gb-lcdBg/70 leading-snug">{row.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
