import { GameBoyShell } from '@/components/GameBoyShell';
import { ALL_THEMES, THEME_LABELS } from '@/design/pipThemes';
import { usePipTheme } from '@/design/usePipTheme';
import { useNavigate } from 'react-router-dom';

export function PipStyleLab() {
  const navigate = useNavigate();
  const { theme, setTheme } = usePipTheme();

  return (
    <GameBoyShell onB={() => navigate('/')}>
      <div className="p-3 space-y-3">
        <h1 className="text-[18px] font-extrabold text-gb-ink">Style Lab</h1>
        <p className="text-[14px] text-gb-ink/80 leading-snug">
          Vergleich der drei Designrichtungen. Inhalte bleiben unveraendert, nur die visuelle Darstellung wechselt.
        </p>

        <div className="grid grid-cols-3 gap-2">
          {ALL_THEMES.map((item) => {
            const active = theme === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTheme(item)}
                className={`rounded-md border-2 px-2 py-2 text-[12px] font-extrabold transition ${
                  active
                    ? 'border-gb-ink bg-gb-lcdBgDark/40 text-gb-ink'
                    : 'border-gb-ink/35 bg-white/60 text-gb-ink/80'
                }`}
              >
                {THEME_LABELS[item]}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border-2 border-gb-ink/35 bg-white/70 p-3 space-y-2">
          <p className="lcd-text text-[11px] text-gb-ink/70">SAMPLE</p>
          <h2 className="text-[16px] font-extrabold text-gb-ink">Szene und Entscheidung</h2>
          <p className="text-[14px] text-gb-ink/80">
            Wie reagiert die Patientin auf diese Formulierung?
          </p>
          <div className="space-y-2">
            <Choice text="A · Erst die Sorge aufgreifen und kurz warten." state="selected" />
            <Choice text="B · Sofort in den medizinischen Fragenkatalog." state="default" />
            <Choice text="C · Nur beruhigen, ohne nachzufragen." state="incorrect" />
          </div>
        </div>

        <p className="text-[12px] text-gb-ink/70">
          Aktives Theme: <span className="font-extrabold">{THEME_LABELS[theme]}</span>
        </p>
      </div>
    </GameBoyShell>
  );
}

function Choice({ text, state }: { text: string; state: 'default' | 'selected' | 'incorrect' }) {
  const stateClass =
    state === 'selected'
      ? 'border-gb-ink bg-gb-lcdBgDark/45'
      : state === 'incorrect'
        ? 'border-gb-accent bg-gb-accent/20'
        : 'border-gb-ink/30 bg-gb-lcdBgDark/20';
  return (
    <button type="button" className={`w-full rounded-md border-2 px-3 py-2 text-left ${stateClass}`}>
      <span className="text-[15px] text-gb-ink leading-snug">{text}</span>
    </button>
  );
}
