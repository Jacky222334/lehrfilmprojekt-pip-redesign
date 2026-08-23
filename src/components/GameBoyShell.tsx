import { useState, useEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Compass, ClipboardList } from 'lucide-react';
import { CareModal } from './CareModal';
import { OrientationModal } from './OrientationModal';
import { AboutModal } from './AboutModal';
import { CourseInfoModal } from './CourseInfoModal';
import { AnleitungModal } from './AnleitungModal';
import { CrewShowcaseModal } from './CrewShowcaseModal';
import { PIP_ABOUT_EVENT } from '@/data/aboutPip';
import { PIP_COURSE_EVENT } from '@/data/courseInfo';
import { PIP_CARE_EVENT } from '@/data/careContacts';
import { PIP_ANLEITUNG_EVENT } from '@/data/anleitung';
import { CuriousPips } from './CuriousPips';
import { PipsTrioWalk } from './PipsTrioWalk';
import { USZLogo, USZ_PSY_URL } from './InstitutionLogos';

interface GameBoyShellProps {
  children: ReactNode;
  onDpadUp?: () => void;
  onDpadDown?: () => void;
  onDpadLeft?: () => void;
  onDpadRight?: () => void;
  onA?: () => void;
  onB?: () => void;
  showControls?: boolean;
  lcdScroll?: boolean;
  showPips?: boolean;
  showTrio?: boolean;
  variant?: 'classic' | 'fullscreen';
}

export function GameBoyShell({
  children,
  onDpadUp,
  onDpadDown,
  onDpadLeft,
  onDpadRight,
  onA,
  onB,
  lcdScroll = true,
  showPips = false,
  showTrio = true,
}: GameBoyShellProps) {
  const navigate = useNavigate();
  const goHome = useCallback(() => navigate('/'), [navigate]);
  const goBack = onDpadLeft ?? onB;
  const goForward = onDpadRight ?? onA;
  const [careOpen, setCareOpen] = useState(false);
  const [orientOpen, setOrientOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [crewOpen, setCrewOpen] = useState(false);
  const [courseOpen, setCourseOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [flicker, setFlicker] = useState(false);
  const flickerTimer = useRef<number | null>(null);

  const handlePipsActive = (active: boolean) => {
    if (active) {
      setFlicker(true);
      if (flickerTimer.current) clearTimeout(flickerTimer.current);
      flickerTimer.current = window.setTimeout(() => setFlicker(false), 600);
    }
  };

  useEffect(() => {
    return () => {
      if (flickerTimer.current) clearTimeout(flickerTimer.current);
    };
  }, []);

  useEffect(() => {
    const openAbout = () => setAboutOpen(true);
    const openCourse = () => setCourseOpen(true);
    const openCare = () => setCareOpen(true);
    const openGuide = () => setGuideOpen(true);
    window.addEventListener(PIP_ABOUT_EVENT, openAbout);
    window.addEventListener(PIP_COURSE_EVENT, openCourse);
    window.addEventListener(PIP_CARE_EVENT, openCare);
    window.addEventListener(PIP_ANLEITUNG_EVENT, openGuide);
    return () => {
      window.removeEventListener(PIP_ABOUT_EVENT, openAbout);
      window.removeEventListener(PIP_COURSE_EVENT, openCourse);
      window.removeEventListener(PIP_CARE_EVENT, openCare);
      window.removeEventListener(PIP_ANLEITUNG_EVENT, openGuide);
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) {
        return;
      }
      switch (e.key) {
        case 'ArrowUp': onDpadUp?.(); break;
        case 'ArrowDown': onDpadDown?.(); break;
        case 'ArrowLeft': goBack?.(); break;
        case 'ArrowRight': goForward?.(); break;
        case 'a': case 'A': case 'f': case 'F': case 'g': case 'G': goForward?.(); break;
        case 'b': case 'B': case 'Backspace': goBack?.(); break;
        case 'h': case 'H': goHome(); break;
        default: return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onDpadUp, onDpadDown, goBack, goForward, goHome]);

  return (
    <div className="gb-shell flex flex-col p-1.5 sm:p-3 pb-1.5 sm:pb-3 min-h-0">
      {/* Kopfzeile: USZ links, KURS/KARTE/SOS rechts */}
      <div className="flex items-center justify-between gap-1 mb-1 px-0.5 shrink-0 min-w-0">
        <div className="flex items-center gap-1 min-w-0">
          <a
            href={USZ_PSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Klinik für Konsiliarpsychiatrie und Psychosomatik, USZ"
            aria-label="USZ Klinik für Konsiliarpsychiatrie und Psychosomatik (öffnet neue Seite)"
            className="shrink-0 rounded-sm active:translate-y-0.5 transition-transform"
          >
            <USZLogo className="h-6 sm:h-7 w-auto" />
          </a>
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            title="Über PIP — Software, CST, Credits"
            aria-label="Über PIP — Softwareinfo"
            className="pip-mark shrink-0 active:translate-y-0.5 transition-transform"
          >
            PIP!
          </button>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setCourseOpen(true)}
            aria-label="Kurs"
            className="flex items-center gap-1 rounded-full bg-[#003B7A] border-2 border-[#002F6C] px-1.5 py-1 active:translate-y-0.5 transition-transform"
          >
            <ClipboardList size={10} className="text-white" />
            <span className="lcd-text text-[8px] sm:text-[9px] text-white">KURS</span>
          </button>
          <button
            type="button"
            onClick={() => setOrientOpen(true)}
            aria-label="Karte"
            className="flex items-center gap-1 rounded-full bg-[#003B7A] border-2 border-[#002F6C] px-1.5 py-1 active:translate-y-0.5 transition-transform"
          >
            <Compass size={10} className="text-white" />
            <span className="lcd-text text-[8px] sm:text-[9px] text-white">KARTE</span>
          </button>
          <button
            type="button"
            onClick={() => setCareOpen(true)}
            aria-label="SOS"
            className="flex items-center gap-1 rounded-full bg-gb-accent border-2 border-[#002F6C] px-1.5 py-1 active:translate-y-0.5 transition-transform"
          >
            <Heart size={10} className="text-white" fill="currentColor" />
            <span className="lcd-text text-[8px] sm:text-[9px] text-white">SOS</span>
          </button>
        </div>
      </div>

      {/* USZ-blauer Screen-Rahmen */}
      <div className="pip-lcd-bezel rounded-sm p-px border flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-end px-1 shrink-0 h-3">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gb-accent animate-blink" />
            <span className="w-1.5 h-1.5 rounded-full bg-gb-lcdBgDark" />
          </div>
        </div>
        <div className="relative flex-1 min-h-0">
          <div
            className={`lcd-bg rounded-md absolute inset-0 flex flex-col ${
              lcdScroll ? 'lcd-scroll overflow-y-auto' : 'overflow-hidden'
            } ${flicker ? 'tv-flicker' : ''}`}
          >
            <div className="flex-1 min-h-0 flex flex-col h-full max-h-full">
              {children}
            </div>
            {showTrio ? <PipsTrioWalk /> : null}
          </div>
          <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
          <CrewShowcaseModal open={crewOpen} onClose={() => setCrewOpen(false)} />
          <CourseInfoModal open={courseOpen} onClose={() => setCourseOpen(false)} />
          <AnleitungModal open={guideOpen} onClose={() => setGuideOpen(false)} />
          <CareModal open={careOpen} onClose={() => setCareOpen(false)} />
          <OrientationModal open={orientOpen} onClose={() => setOrientOpen(false)} />
        </div>
      </div>

      {showPips && (
        <div className="relative h-7 mt-1 overflow-hidden shrink-0">
          <CuriousPips onActiveChange={handlePipsActive} />
        </div>
      )}

      {/* Nur Controls — Text/Logos entfernt */}
      <div className="mt-1 grid grid-cols-3 items-center gap-1 shrink-0">
        <div className="flex justify-center">
          <DPad
            onUp={onDpadUp}
            onDown={onDpadDown}
            onLeft={goBack}
            onRight={goForward}
          />
        </div>
        <div className="flex justify-center gap-1 rotate-[-25deg]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#0054A6]" />
          ))}
        </div>
        <div className="flex justify-center items-center gap-2 sm:gap-3 rotate-[-25deg]">
          <RoundButton label="H" ariaLabel="Home" onClick={goHome} />
          <RoundButton label="Fw" ariaLabel="Vorwärts" onClick={goForward} />
        </div>
      </div>
      <button
        type="button"
        className="gb-shell-engraving"
        onClick={() => setCrewOpen(true)}
        aria-label="PIP Crew vorstellen"
        title="PIP Crew vorstellen"
      >
        PIP!
      </button>
    </div>
  );
}

function DPad({
  onUp,
  onDown,
  onLeft,
  onRight,
}: {
  onUp?: () => void;
  onDown?: () => void;
  onLeft?: () => void;
  onRight?: () => void;
}) {
  const arm = 'pip-key active:brightness-90 transition-[filter]';
  return (
    <div className="relative w-14 h-14 sm:w-20 sm:h-20 select-none">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 pip-key rounded-sm" />
      <button
        type="button"
        aria-label="Hoch"
        onClick={onUp}
        className={`absolute left-1/2 -translate-x-1/2 top-0 w-5 h-6 sm:w-6 sm:h-7 rounded-t-md ${arm}`}
      />
      <button
        type="button"
        aria-label="Runter"
        onClick={onDown}
        className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-5 h-6 sm:w-6 sm:h-7 rounded-b-md ${arm}`}
      />
      <button
        type="button"
        aria-label="Zurück"
        onClick={onLeft}
        className={`absolute top-1/2 -translate-y-1/2 left-0 h-5 w-6 sm:h-6 sm:w-7 rounded-l-md ${arm}`}
      />
      <button
        type="button"
        aria-label="Vorwärts"
        onClick={onRight}
        className={`absolute top-1/2 -translate-y-1/2 right-0 h-5 w-6 sm:h-6 sm:w-7 rounded-r-md ${arm}`}
      />
    </div>
  );
}

function RoundButton({
  label,
  ariaLabel,
  onClick,
}: {
  label: string;
  ariaLabel: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={onClick}
      className="pip-key-round min-w-9 h-8 sm:min-w-10 sm:h-9 px-1 rounded-full border-2 border-[#8a1c28] active:translate-y-0.5 transition-transform flex items-center justify-center"
    >
      <span className="lcd-text text-[8px] sm:text-[9px] text-white leading-none">{label}</span>
    </button>
  );
}
