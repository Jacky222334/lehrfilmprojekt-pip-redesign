import { OWL_PX } from '@/lib/mascot';

const EULE_ARZT = '/ui/eule-arzt.png';

interface CompanionSpeechProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  animate?: 'idle' | 'hop' | 'none';
  owlSize?: 'sm' | 'md' | 'lg';
  className?: string;
  portraitSrc?: string;
}

export function CompanionSpeech({
  text,
  size = 'md',
  animate = 'idle',
  owlSize = 'sm',
  className = '',
  portraitSrc = EULE_ARZT,
}: CompanionSpeechProps) {
  const textPx = size === 'lg' ? 'text-[15px]' : size === 'md' ? 'text-[14px]' : 'text-[13px]';
  const owlPx = OWL_PX[owlSize];
  const animClass = animate === 'hop' ? 'pip-bird-hop' : animate === 'none' ? '' : 'pip-bird-idle';
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <div className="shrink-0" style={{ width: owlPx, height: owlPx }}>
        <img
          src={portraitSrc}
          alt=""
          width={owlPx}
          height={owlPx}
          draggable={false}
          className={`pixelated object-contain ${animClass}`}
          style={{ width: owlPx, height: owlPx, objectFit: 'contain', imageRendering: 'pixelated' }}
        />
      </div>
      <div className="relative flex-1 bg-gb-lcdBgDark/40 border-2 border-gb-ink rounded-md px-3 py-2">
        <span
          className="absolute left-[-6px] bottom-2 w-2 h-2 bg-gb-lcdBgDark/40 border-l-2 border-b-2 border-gb-ink"
          style={{ transform: 'rotate(45deg)' }}
        />
        <p className={`${textPx} text-gb-ink leading-relaxed`}>{text}</p>
      </div>
    </div>
  );
}
