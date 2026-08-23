import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { anleitung, anleitungPages } from '@/data/anleitung';

interface AnleitungModalProps {
  open: boolean;
  onClose: () => void;
}

export function AnleitungModal({ open, onClose }: AnleitungModalProps) {
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (open) setPage(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  const last = page === anleitungPages.length - 1;
  const current = anleitungPages[page];

  const goNext = () => {
    if (last) onClose();
    else setPage((n) => n + 1);
  };

  return createPortal(
    <div className="anleitung-modal" role="dialog" aria-modal="true" aria-label="PIP-Anleitung">
      <div className="anleitung-modal-bar">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen size={14} className="text-gb-lcdBg shrink-0" />
          <span className="lcd-text text-[11px] text-gb-lcdBg truncate">
            {anleitung.title}
          </span>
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

      <article className="anleitung-page">
        <p className="lcd-text anleitung-page-kicker">{current.kicker}</p>
        <h2 className="anleitung-page-title">{current.title}</h2>
        {'comicImage' in current && current.comicImage ? (
          <div className="anleitung-comic-page">
            <img
              className="anleitung-comic-crop"
              src={current.comicImage}
              alt={current.comicAlt}
            />
          </div>
        ) : null}
        {'body' in current && current.body ? (
          <p className="anleitung-page-body">{current.body}</p>
        ) : null}
        {'items' in current && current.items ? (
          <ol className="anleitung-page-list">
            {current.items.map((item) => (
              <li key={item.label}>
                <span className="anleitung-page-n" aria-hidden>
                  {item.n}
                </span>
                <div>
                  <p className="anleitung-page-item-title">{item.label}</p>
                  <p className="anleitung-page-item-text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </article>

      <div className="anleitung-modal-nav">
        <button
          type="button"
          className="anleitung-nav-btn"
          onClick={() => setPage((n) => Math.max(0, n - 1))}
          disabled={page === 0}
          aria-label="Vorherige Seite"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="anleitung-dots" aria-hidden>
          {anleitungPages.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`anleitung-dot${i === page ? ' is-on' : ''}`}
              onClick={() => setPage(i)}
              aria-label={item.label}
            />
          ))}
        </div>
        <button
          type="button"
          className="anleitung-nav-btn is-next"
          onClick={goNext}
          aria-label={last ? 'Anleitung schliessen' : 'Nächste Seite'}
        >
          {last ? 'Fertig' : 'Weiter'}
          {!last ? <ChevronRight size={16} /> : null}
        </button>
      </div>
    </div>,
    document.body,
  );
}
