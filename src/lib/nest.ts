/** Festes Wissensnest. Einmal gelegt, bleibt es. Kein Löschen. */

export const NEST_KEY = 'pip-wissensnest-v2';
export const NEST_EVENT = 'pip-nest-change';

export type NestKind = 'feather' | 'own' | 'egg';

export interface NestItem {
  id: string;
  kind: NestKind;
  text: string;
  sourceNodeId: string;
  offeredId?: string;
  color?: string;
  at: number;
}

export interface Wissensnest {
  v: 1;
  items: NestItem[];
}

const empty = (): Wissensnest => ({ v: 1, items: [] });

function notify(): void {
  window.dispatchEvent(new Event(NEST_EVENT));
}

export function loadNest(): Wissensnest {
  try {
    const raw = localStorage.getItem(NEST_KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<Wissensnest>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter((item) => item && typeof item.text === 'string')
      : [];
    return { v: 1, items };
  } catch {
    return empty();
  }
}

function persist(nest: Wissensnest): void {
  try {
    localStorage.setItem(NEST_KEY, JSON.stringify(nest));
    notify();
  } catch {
    /* voll / privat */
  }
}

export function itemsForNode(nodeId: string, nest = loadNest()): NestItem[] {
  return nest.items.filter((item) => item.sourceNodeId === nodeId);
}

export function nodeHasOfficialFeathers(nodeId: string, nest = loadNest()): boolean {
  return nest.items.some((item) => item.sourceNodeId === nodeId && item.kind === 'feather');
}

/** Nur hinzufügen. Vorhandene Federn und Eier bleiben. */
export function placeInNest(
  nodeId: string,
  pick: { offered: { id: string; text: string; color?: string }[]; own?: string; egg?: string },
): Wissensnest {
  const nest = loadNest();
  const at = Date.now();
  const have = new Set(nest.items.map((item) => item.id));

  for (const feather of pick.offered) {
    const id = `${nodeId}-feather-${feather.id}`;
    if (have.has(id)) continue;
    nest.items.push({
      id,
      kind: 'feather',
      text: feather.text,
      sourceNodeId: nodeId,
      offeredId: feather.id,
      color: feather.color,
      at,
    });
    have.add(id);
  }

  const own = pick.own?.trim() ?? '';
  if (own.length >= 4 && !have.has(`${nodeId}-own`)) {
    nest.items.push({
      id: `${nodeId}-own`,
      kind: 'own',
      text: own,
      sourceNodeId: nodeId,
      color: 'yellow',
      at,
    });
  }

  const egg = pick.egg?.trim() ?? '';
  if (egg.length >= 4 && !have.has(`${nodeId}-egg`)) {
    nest.items.push({
      id: `${nodeId}-egg`,
      kind: 'egg',
      text: egg,
      sourceNodeId: nodeId,
      at,
    });
  }

  persist(nest);
  return nest;
}

export function resetNest(): Wissensnest {
  const nest = empty();
  persist(nest);
  return nest;
}

export function nestCounts(nest = loadNest()) {
  return {
    feathers: nest.items.filter((item) => item.kind === 'feather').length,
    own: nest.items.filter((item) => item.kind === 'own').length,
    eggs: nest.items.filter((item) => item.kind === 'egg').length,
    total: nest.items.length,
  };
}

export function nestStage(nest = loadNest()): 'leer' | 'halb' | 'voll' {
  const n = nestCounts(nest).total;
  if (n <= 0) return 'leer';
  if (n < 8) return 'halb';
  return 'voll';
}

/** Fünf Stufen wie auf der Nest-Fortschritt-Tafel. */
export const NEST_STEPS = [
  { id: 1, key: 'anfang', label: 'Anfang', src: '/ui/nest/nest-step-1.png?v=screen', min: 0 },
  { id: 2, key: 'wenig', label: 'Wenig gefüllt', src: '/ui/nest/nest-step-2.png?v=screen', min: 1 },
  { id: 3, key: 'halb', label: 'Halb voll', src: '/ui/nest/nest-step-3.png?v=screen', min: 5 },
  { id: 4, key: 'fast', label: 'Fast voll', src: '/ui/nest/nest-step-4.png?v=screen', min: 9 },
  { id: 5, key: 'voll', label: 'Gut gefüllt', src: '/ui/nest/nest-step-5.png?v=screen', min: 13 },
] as const;

export function nestStepIndex(nest = loadNest()): number {
  const n = nestCounts(nest).total;
  if (n >= 13) return 4;
  if (n >= 9) return 3;
  if (n >= 5) return 2;
  if (n >= 1) return 1;
  return 0;
}
