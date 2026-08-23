import { useMemo, useState } from 'react';
import { EGG_SRC, FEATHER_SRC, NEST_PODCASTS, OWN_FEATHER_SRC, type FeatherColor } from '@/data/feathers';
import { loadNest, nestCounts, nestStage, type NestItem } from '@/lib/nest';

const KIND_LABEL: Record<NestItem['kind'], string> = {
  feather: 'Wissensfeder',
  own: 'Eigene Feder',
  egg: 'Offenes Ei',
};

function iconFor(item: NestItem): string {
  if (item.kind === 'egg') return EGG_SRC;
  if (item.kind === 'own') return OWN_FEATHER_SRC;
  const color = item.color as FeatherColor | undefined;
  return color && FEATHER_SRC[color] ? FEATHER_SRC[color] : FEATHER_SRC.blue;
}

function podcastLabel(nodeId: string): string {
  return NEST_PODCASTS.find((item) => item.nodeId === nodeId)?.label ?? nodeId;
}

const ON_NEST = 5;

export function WissensnestView({ emptyHint }: { emptyHint?: string }) {
  const nest = loadNest();
  const counts = nestCounts(nest);
  const stage = nestStage(nest);
  const [filter, setFilter] = useState<string>('all');

  const shown = useMemo(() => {
    if (filter === 'all') return nest.items;
    return nest.items.filter((item) => item.sourceNodeId === filter);
  }, [filter, nest.items]);

  const onNest = shown.slice(0, ON_NEST);

  return (
    <div className="wissensnest">
      <p className="wissensnest-kicker">Dein Wissensnest</p>
      <p className="wissensnest-lead">Hier sammelst du deine wichtigsten Erkenntnisse.</p>

      <div className="wissensnest-filters">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'is-on' : ''}
        >
          Alle Federn
        </button>
        {NEST_PODCASTS.map((pod) => (
          <button
            key={pod.nodeId}
            type="button"
            onClick={() => setFilter(pod.nodeId)}
            className={filter === pod.nodeId ? 'is-on' : ''}
          >
            {pod.label.replace('Podcast ', 'P')}
          </button>
        ))}
      </div>

      <div className="wissensnest-scene" aria-hidden={shown.length === 0}>
        <img src={`/ui/nest/nest-${stage}.png`} alt="" className="wissensnest-bowl" />
        {onNest.map((item, index) => (
          <article
            key={item.id}
            className={`wissensnest-slip wissensnest-slip--${index} ${item.kind === 'egg' ? 'is-egg' : ''}`}
          >
            <img src={iconFor(item)} alt="" />
            <div>
              <p className="wissensnest-slip-k">{KIND_LABEL[item.kind]}</p>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
        {shown.length === 0 ? (
          <p className="wissensnest-empty">
            {emptyHint ?? 'Noch leer. Nach jedem Podcast kommen vier Federn hierher.'}
          </p>
        ) : null}
      </div>

      <div className="wissensnest-stats">
        <span>
          <img src={FEATHER_SRC.blue} alt="" />
          Wissensfedern {counts.feathers}
        </span>
        <span>
          <img src={OWN_FEATHER_SRC} alt="" />
          Eigene {counts.own}
        </span>
        <span>
          <img src={EGG_SRC} alt="" />
          Offene Eier {counts.eggs}
        </span>
      </div>

      {shown.length > ON_NEST ? (
        <ul className="wissensnest-rest">
          {shown.slice(ON_NEST).map((item) => (
            <li key={item.id}>
              <img src={iconFor(item)} alt="" />
              <div>
                <p className="wissensnest-slip-k">
                  {KIND_LABEL[item.kind]} · {podcastLabel(item.sourceNodeId)}
                </p>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
