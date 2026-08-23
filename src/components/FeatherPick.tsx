import { useMemo, useState } from 'react';
import { ArrowRight, Plus, Shield } from 'lucide-react';
import { EGG_SRC, FEATHER_SRC, OWN_FEATHER_SRC, offeredFeathers, type OfferedFeather } from '@/data/feathers';
import { itemsForNode, nestStage, placeInNest } from '@/lib/nest';
import { openPipCare } from '@/data/careContacts';

interface FeatherPickProps {
  nodeId: string;
  onContinue: () => void;
}

export function FeatherPick({ nodeId, onContinue }: FeatherPickProps) {
  const options = offeredFeathers[nodeId] ?? [];
  const saved = useMemo(() => itemsForNode(nodeId), [nodeId]);
  const already = useMemo(
    () =>
      new Set(
        saved
          .filter((item) => item.kind === 'feather' && item.offeredId)
          .map((item) => item.offeredId as string),
      ),
    [saved],
  );
  const [safe, setSafe] = useState(already.size > 0);
  const [placed, setPlaced] = useState<Set<string>>(() => new Set(already));
  const [ownOpen, setOwnOpen] = useState(Boolean(saved.find((item) => item.kind === 'own')));
  const [own, setOwn] = useState(() => saved.find((item) => item.kind === 'own')?.text ?? '');
  const [egg, setEgg] = useState(() => saved.find((item) => item.kind === 'egg')?.text ?? '');

  const waiting = options.filter((item) => !placed.has(item.id));
  const landed = options.filter((item) => placed.has(item.id));
  const canGo = landed.length > 0;
  const stage = nestStage();

  const drop = (item: OfferedFeather) => {
    if (placed.has(item.id)) return;
    placeInNest(nodeId, { offered: [item] });
    setPlaced((prev) => new Set(prev).add(item.id));
  };

  const finish = () => {
    if (!canGo) return;
    placeInNest(nodeId, { offered: [], own, egg });
    onContinue();
  };

  if (!safe) {
    return (
      <div className="space-y-3">
        <div className="rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/20 px-3 py-2.5">
          <p className="lcd-text text-[10px] text-gb-ink/70 mb-1 inline-flex items-center gap-1">
            <Shield size={11} />
            Safety first
          </p>
          <p className="text-[15px] text-gb-ink leading-snug">
            Zuerst Sicherheit — für dich und die Patientin. Wenn die Szene zu nah kommt: SOS oben rechts.
          </p>
          <p className="text-[14px] text-gb-ink/85 leading-snug mt-2">
            Kein Richtig oder Falsch. Erst danach die Ableitungen anklicken und ins Nest legen.
          </p>
        </div>
        <button
          type="button"
          onClick={openPipCare}
          className="w-full rounded-md border-2 border-gb-ink/40 px-3 py-2 active:translate-y-0.5 transition-transform"
        >
          <span className="lcd-text text-[12px] text-gb-ink">SOS / Kummerknopf öffnen</span>
        </button>
        <button
          type="button"
          onClick={() => setSafe(true)}
          className="w-full rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 px-3 py-2.5 active:translate-y-0.5 transition-transform"
        >
          <span className="lcd-text text-[13px] text-gb-ink">Verstanden — Ableitungen wählen</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/20 px-3 py-2.5">
        <p className="lcd-text text-[10px] text-gb-ink/70 mb-1">Ableitung · tippen</p>
        <p className="text-[15px] text-gb-ink leading-snug">
          Tippe eine Feder — sie liegt sofort im Nest und bleibt. Was für dich zählt, nicht alles.
        </p>
      </div>

      <div className={`feather-drop ${landed.length ? 'has-feathers' : ''}`}>
        <img src={`/ui/nest/nest-${stage}.png`} alt="" className="feather-drop-bowl" />
        <p className="lcd-text text-[9px] text-gb-ink/70">
          {landed.length ? `${landed.length} im Nest` : 'Noch leer — Feder antippen'}
        </p>
        {landed.length > 0 ? (
          <ul className="feather-drop-landed">
            {landed.map((item) => (
              <li key={item.id}>
                <img src={FEATHER_SRC[item.color]} alt="" />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {waiting.length > 0 ? (
        <ul className="grid grid-cols-1 gap-2">
          {waiting.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="feather-pick"
                onClick={() => drop(item)}
              >
                <img src={FEATHER_SRC[item.color]} alt="" className="nest-icon shrink-0" />
                <div className="min-w-0 text-left">
                  <p className="lcd-text text-[9px] text-gb-ink/60">Wissensfeder · tippen</p>
                  <p className="text-[14px] text-gb-ink leading-snug">{item.text}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-gb-ink/80">Alle vier Federn liegen im Nest.</p>
      )}

      {!saved.find((item) => item.kind === 'own') ? (
        ownOpen ? (
          <label className="block">
            <span className="lcd-text text-[10px] text-gb-ink/70 inline-flex items-center gap-1">
              <img src={OWN_FEATHER_SRC} alt="" className="nest-icon-sm" />
              Eigene Feder
            </span>
            <textarea
              value={own}
              onChange={(e) => setOwn(e.target.value)}
              rows={2}
              placeholder="Eine Einsicht in deinen Worten."
              className="mt-1 w-full rounded-md border-2 border-gb-ink/40 bg-gb-lcdBgDark/15 px-2.5 py-2 text-[14px] text-gb-ink leading-snug placeholder:text-gb-ink/40"
            />
          </label>
        ) : (
          <button
            type="button"
            onClick={() => setOwnOpen(true)}
            className="w-full rounded-md border-2 border-dashed border-gb-ink/40 px-3 py-2 inline-flex items-center justify-center gap-1.5"
          >
            <Plus size={12} className="text-gb-ink" />
            <span className="lcd-text text-[11px] text-gb-ink">Eigene Feder formulieren</span>
          </button>
        )
      ) : (
        <p className="text-[13px] text-gb-ink/80">Eigene Feder liegt schon im Nest.</p>
      )}

      {!saved.find((item) => item.kind === 'egg') ? (
        <label className="block">
          <span className="lcd-text text-[10px] text-gb-ink/70 inline-flex items-center gap-1">
            <img src={EGG_SRC} alt="" className="nest-icon-sm" />
            Offenes Ei (optional)
          </span>
          <textarea
            value={egg}
            onChange={(e) => setEgg(e.target.value)}
            rows={2}
            placeholder="Eine Frage, die du noch weiterverfolgen möchtest."
            className="mt-1 w-full rounded-md border-2 border-gb-ink/40 bg-gb-lcdBgDark/15 px-2.5 py-2 text-[14px] text-gb-ink leading-snug placeholder:text-gb-ink/40"
          />
        </label>
      ) : (
        <p className="text-[13px] text-gb-ink/80">Offenes Ei liegt schon im Nest.</p>
      )}

      <p className="lcd-text text-[9px] text-gb-ink/50">
        Was im Nest liegt, bleibt. Weiter geht erst nach mindestens einer Feder.
      </p>
      <button
        type="button"
        onClick={finish}
        disabled={!canGo}
        aria-label="Weiter im Fall"
        className="w-full rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 px-3 py-2.5 active:translate-y-0.5 transition-transform inline-flex items-center justify-center gap-2 disabled:opacity-40"
      >
        <span className="lcd-text text-[13px] text-gb-ink">Weiter im Fall</span>
        <ArrowRight size={14} className="text-gb-ink" />
      </button>
    </div>
  );
}
