const KEY = 'pip-reflections-v1';

export type ReflectionMap = Record<string, { text: string; at: number }>;

function loadAll(): ReflectionMap {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ReflectionMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function loadAllReflections(): ReflectionMap {
  return loadAll();
}

export function loadReflection(nodeId: string): string {
  return loadAll()[nodeId]?.text ?? '';
}

export function saveReflection(nodeId: string, text: string): void {
  try {
    const all = loadAll();
    all[nodeId] = { text: text.trim(), at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* privater Modus / voll */
  }
}
