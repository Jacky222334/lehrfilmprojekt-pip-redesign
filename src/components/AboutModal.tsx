import { X } from 'lucide-react';
import { PIP_LONG, PIP_NAME, pipAbout } from '@/data/aboutPip';
import { courseInfo, openCourseInfo } from '@/data/courseInfo';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-gb-ink/80 flex flex-col lcd-scroll overflow-y-auto overscroll-contain">
      <div className="sticky top-0 bg-gb-ink px-3 py-2 flex items-center justify-between shrink-0">
        <span className="lcd-text text-[13px] text-gb-lcdBg">{PIP_NAME}!</span>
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
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Kurs für Studierende</p>
          <p className="text-[15px] text-gb-lcdBg leading-snug">{courseInfo.title}</p>
          <p className="text-[13px] text-gb-lcdBg/80 leading-snug mt-1">{courseInfo.semester}</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              openCourseInfo();
            }}
            className="mt-2 w-full rounded-md border-2 border-gb-lcdBg bg-gb-lcdBg/20 px-3 py-1.5 active:translate-y-0.5 transition-transform"
          >
            <span className="lcd-text text-[11px] text-gb-lcdBg">Kursinfo öffnen</span>
          </button>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Was es heisst</p>
          <p className="text-[15px] text-gb-lcdBg leading-snug">
            <strong>{PIP_NAME}</strong> = {PIP_LONG}.
          </p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug mt-2">{pipAbout.meaning}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Was es ist</p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug">{pipAbout.what}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Software</p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug">{pipAbout.software}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Dreh</p>
          <p className="text-[15px] text-gb-lcdBg leading-snug">{pipAbout.production.title}</p>
          <p className="text-[13px] text-gb-lcdBg/80 leading-snug mt-1">
            {pipAbout.production.date}
            <br />
            {pipAbout.production.place}
            <br />
            {pipAbout.production.sets}
            <br />
            {pipAbout.production.language}
          </p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Spiel</p>
          <ul className="space-y-2">
            {pipAbout.cast.map((row) => (
              <li key={row.role}>
                <p className="text-[14px] text-gb-lcdBg leading-snug">{row.name}</p>
                <p className="text-[12px] text-gb-lcdBg/70 leading-snug">{row.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Wer es gemacht hat</p>
          <ul className="space-y-2">
            {pipAbout.crew.map((row) => (
              <li key={row.role}>
                <p className="text-[14px] text-gb-lcdBg leading-snug">{row.name}</p>
                <p className="text-[12px] text-gb-lcdBg/70 leading-snug">{row.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="text-[12px] text-gb-lcdBg/55 leading-relaxed">
          Angaben nach {pipAbout.production.source}. Fiktiver Fall, keine echten Patientendaten.
        </p>
      </div>
    </div>
  );
}
