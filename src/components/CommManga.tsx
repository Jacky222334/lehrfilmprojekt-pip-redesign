import { forwardRef } from 'react';
import { USZLogo, UZHLogo } from '@/components/InstitutionLogos';
import { FEATHER_SRC, type FeatherColor } from '@/data/feathers';
import { mangaPanels, type MangaStory } from '@/lib/manga';

function isFeatherColor(value: string | undefined): value is FeatherColor {
  return value === 'blue' || value === 'orange' || value === 'green' || value === 'purple';
}

interface CommMangaProps {
  story: MangaStory;
}

export const CommManga = forwardRef<HTMLElement, CommMangaProps>(function CommManga(
  { story },
  ref,
) {
  const panels = mangaPanels(story);
  const ownLine = story.own[0]?.text || story.eggs[0]?.text || '';

  return (
    <article ref={ref} className="manga-sheet" aria-label="Kommunikations-Manga Urkunde">
      <div className="manga-ornament" aria-hidden />
      <header className="manga-head">
        <div className="manga-brands">
          <USZLogo className="manga-usz" />
          <UZHLogo className="manga-uzh" />
        </div>
        <p className="manga-kicker">Patient Interaction Practice</p>
        <h1>Kommunikations-Manga</h1>
        <p className="manga-urk">Urkunde</p>
        <p className="manga-fall">Lehrfall Frau Wittwer · Universitätsspital Zürich</p>
      </header>

      <section className="manga-hero">
        <img src="/ui/eule/celebrate.png" alt="" className="manga-hero-owl" />
        <div>
          <p className="manga-confirm">Diese Urkunde bestätigt, dass</p>
          <h2>{story.name}</h2>
          <p>
            den Fall durchlaufen und die fünf Debriefs gehört hat.
            Kein Zeugnis, keine Note — ein Erinnerungsstück an die eigene Haltung.
          </p>
          <p className="manga-path">{story.pathLine}</p>
        </div>
      </section>

      <div className="manga-grid">
        {panels.map((panel, index) => (
          <figure key={panel.title} className="manga-panel">
            <figcaption>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {panel.title}
            </figcaption>
            <img src={panel.owl} alt="" />
            <div className="manga-bubble">
              {isFeatherColor(panel.color) ? (
                <img src={FEATHER_SRC[panel.color]} alt="" className="manga-feather" />
              ) : null}
              <p>{panel.text}</p>
            </div>
          </figure>
        ))}
      </div>

      {ownLine ? (
        <blockquote className="manga-own">
          <span>Dein Satz</span>
          <p>«{ownLine}»</p>
        </blockquote>
      ) : null}

      <footer className="manga-foot">
        <div className="manga-seal" aria-hidden>
          <b>PIP</b>
          <small>USZ · UZH</small>
        </div>
        <div className="manga-meta">
          <p>
            Zürich, {story.dateLabel}
            <br />
            Nr. {story.serial}
          </p>
          <p>
            {story.counts.feathers} Wissensfedern
            {story.counts.own ? ` · ${story.counts.own} eigene` : ''}
            {story.counts.eggs ? ` · ${story.counts.eggs} offene Fragen` : ''}
          </p>
          <p className="manga-fine">Proof of Concept · kein Leistungsnachweis</p>
        </div>
      </footer>
    </article>
  );
});
