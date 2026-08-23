import { useState, useEffect, useRef } from 'react';
import { Phone, Mail, X, Heart } from 'lucide-react';
import { PipDoctor } from './PipDoctor';
import { careContacts, pipCareLine } from '@/data/careContacts';
import type { CareContact } from '@/data/careContacts';

interface CareModalProps {
  open: boolean;
  onClose: () => void;
}

export function CareModal({ open, onClose }: CareModalProps) {
  const [pieps, setPieps] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!open) {
      setPieps(0);
      return;
    }

    setPieps(0);

    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;

      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.35);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.35 + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.35);
        osc.stop(ctx.currentTime + i * 0.35 + 0.12);
      }
    } catch {
      /* Audio optional (z. B. Browser-Policy). */
    }

    let count = 0;
    const interval = setInterval(() => {
      count++;
      setPieps(count);
      if (count >= 3) clearInterval(interval);
    }, 350);

    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-gb-ink/80 flex flex-col lcd-scroll overflow-y-auto overscroll-contain">
      <div className="sticky top-0 bg-gb-ink px-3 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Heart size={14} className="text-gb-lcdBg" />
          <span className="lcd-text text-[13px] text-gb-lcdBg">Kummerknopf</span>
        </div>
        <button
          onClick={onClose}
          aria-label="Schliessen"
          className="text-gb-lcdBg active:translate-y-0.5 transition-transform"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-3 shrink-0">
        <div className="flex items-end gap-2 mb-2">
          <div className="shrink-0" style={{ width: 44, height: 44 }}>
            <PipDoctor size={44} />
          </div>
          <div className="relative flex-1 bg-gb-lcdBgDark border-2 border-gb-lcdBg rounded-md px-3 py-2">
            <span
              className="absolute left-[-6px] bottom-2 w-2 h-2 bg-gb-lcdBgDark border-l-2 border-b-2 border-gb-lcdBg"
              style={{ transform: 'rotate(45deg)' }}
            />
            <p className="text-[14px] text-gb-lcdBg leading-relaxed">{pipCareLine}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 mb-3 pl-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`lcd-text text-[13px] transition-opacity ${i < pieps ? 'text-gb-lcdBg opacity-100' : 'text-gb-lcdBg/30 opacity-40'}`}
            >
              ●
            </span>
          ))}
          <span className="lcd-text text-[10px] text-gb-lcdBg/60 ml-2">Pip piept</span>
        </div>
      </div>

      <div className="px-3 pb-4 space-y-2">
        {careContacts.map((c) => (
          <ContactCard key={c.id} contact={c} />
        ))}
        <div className="mt-3 rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/30 px-3 py-2">
          <p className="text-[13px] text-gb-lcdBg/70 leading-relaxed">
            Alle Nummern sind Platzhalter. Bitte durch echte Kontakte ersetzen.
          </p>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ contact }: { contact: CareContact }) {
  const tone = contact.urgent ? 'orange' : 'yellow';
  return (
    <div className={`sos-card sos-card--${tone}`}>
      <div className="sos-card-head">
        <img
          src={contact.birdSrc}
          alt={contact.birdName}
          draggable={false}
          className="sos-card-bird"
        />
        <div className="min-w-0">
          <p className="sos-card-birdname">{contact.birdName}</p>
          <p className="sos-card-label">{contact.label}</p>
        </div>
      </div>
      <p className="sos-card-text">{contact.description}</p>
      <div className="sos-card-actions">
        {contact.phone && (
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="sos-card-btn"
          >
            <Phone size={12} />
            <span>{contact.phone}</span>
          </a>
        )}
        {contact.email && (
          <a href={`mailto:${contact.email}`} className="sos-card-btn">
            <Mail size={12} />
            <span>Mail</span>
          </a>
        )}
      </div>
      <p className="sos-card-hours">{contact.hours}</p>
    </div>
  );
}
