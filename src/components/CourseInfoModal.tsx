import { ClipboardList, FileText, X } from 'lucide-react';
import { COURSE_PDF, courseInfo } from '@/data/courseInfo';

interface CourseInfoModalProps {
  open: boolean;
  onClose: () => void;
}

export function CourseInfoModal({ open, onClose }: CourseInfoModalProps) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-gb-ink/80 flex flex-col lcd-scroll overflow-y-auto overscroll-contain">
      <div className="sticky top-0 bg-gb-ink px-3 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <ClipboardList size={14} className="text-gb-lcdBg" />
          <span className="lcd-text text-[13px] text-gb-lcdBg">Kurs</span>
        </div>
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
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Kurs</p>
          <p className="text-[15px] text-gb-lcdBg leading-snug">{courseInfo.title}</p>
          <p className="text-[13px] text-gb-lcdBg/80 leading-snug mt-1">
            {courseInfo.semester}
            <br />
            {courseInfo.chair}
          </p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug mt-2">{courseInfo.welcome}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Organisation</p>
          <ul className="space-y-1.5">
            {courseInfo.notes.map((line) => (
              <li key={line} className="text-[14px] text-gb-lcdBg/85 leading-snug">
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Aufbau</p>
          <ul className="space-y-1.5">
            {courseInfo.structure.map((line) => (
              <li key={line} className="text-[14px] text-gb-lcdBg/85 leading-snug">
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Ort</p>
          <p className="text-[15px] text-gb-lcdBg leading-snug">{courseInfo.place.name}</p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug mt-1">
            {courseInfo.place.address}
            <br />
            {courseInfo.place.transit}
          </p>
          <p className="text-[13px] text-gb-lcdBg/75 leading-snug mt-2">{courseInfo.place.dialysis}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-1">Absenzen</p>
          <p className="text-[14px] text-gb-lcdBg/85 leading-snug">{courseInfo.absences}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Fünf Nachmittage</p>
          <ul className="space-y-2.5">
            {courseInfo.days.map((day) => (
              <li key={day.id}>
                <p className="text-[14px] text-gb-lcdBg leading-snug">
                  {day.label} · {day.kind}
                </p>
                <p className="text-[13px] text-gb-lcdBg/75 leading-snug mt-0.5">{day.prep}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Literatur (auf VAM)</p>
          <ul className="space-y-1.5">
            {courseInfo.literature.map((line) => (
              <li key={line} className="text-[13px] text-gb-lcdBg/85 leading-snug">
                {line}
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-gb-lcdBg/65 leading-snug mt-2">{courseInfo.literatureNote}</p>
        </section>

        <section className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/25 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-lcdBg/70 mb-2">Kontakt</p>
          <ul className="space-y-2">
            {courseInfo.contacts.map((row) => (
              <li key={row.role}>
                <p className="text-[14px] text-gb-lcdBg leading-snug">{row.name}</p>
                <p className="text-[12px] text-gb-lcdBg/70 leading-snug">{row.role}</p>
                {'mail' in row && row.mail ? (
                  <a
                    href={`mailto:${row.mail}`}
                    className="text-[13px] text-gb-lcdBg underline underline-offset-2"
                  >
                    {row.mail}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <a
          href={COURSE_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-md border-2 border-gb-lcdBg bg-gb-lcdBg/20 px-3 py-2.5 active:translate-y-0.5 transition-transform"
        >
          <FileText size={14} className="text-gb-lcdBg" />
          <span className="lcd-text text-[11px] text-gb-lcdBg">Kursprogramm (PDF)</span>
        </a>

        {courseInfo.extras.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[13px] text-gb-lcdBg/80 underline underline-offset-2 leading-snug px-1"
          >
            {item.label}
          </a>
        ))}

        <p className="text-[12px] text-gb-lcdBg/55 leading-relaxed">
          Angaben nach {courseInfo.source}. Massgeblich bleibt das PDF und VAM.
        </p>
      </div>
    </div>
  );
}
