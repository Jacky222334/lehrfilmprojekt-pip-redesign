import type { ProgressState, ModuleId } from '@/types';

const KEY = 'cst-boy-progress-v1';

const empty: ProgressState = {
  completedModules: [],
  trainingScores: {},
};

function flattenModules(parsed: Partial<ProgressState> & { completedModules?: unknown }): ModuleId[] {
  const raw = parsed.completedModules;
  if (Array.isArray(raw)) {
    return raw.filter((item): item is ModuleId =>
      item === 'film' || item === 'agent' || item === 'quiz' || item === 'podcast',
    );
  }
  if (raw && typeof raw === 'object') {
    const set = new Set<ModuleId>();
    for (const mods of Object.values(raw as Record<string, ModuleId[]>)) {
      for (const mod of mods ?? []) {
        if (mod === 'film' || mod === 'agent' || mod === 'quiz' || mod === 'podcast') {
          set.add(mod);
        }
      }
    }
    return [...set];
  }
  return [];
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty, trainingScores: {} };
    const parsed = JSON.parse(raw) as Partial<ProgressState> & {
      quizScores?: Record<string, { correct: number; total: number }>;
    };
    const firstScore = parsed.quizScore
      ?? (parsed.quizScores ? Object.values(parsed.quizScores)[0] : undefined);
    return {
      quizScore: firstScore,
      completedModules: flattenModules(parsed),
      trainingScores: parsed.trainingScores ?? {},
    };
  } catch {
    return { ...empty, trainingScores: {} };
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Storage kann in privaten Kontexten blockiert sein. */
  }
}

export function markModuleDone(moduleId: ModuleId): ProgressState {
  const state = loadProgress();
  if (!state.completedModules.includes(moduleId)) {
    state.completedModules = [...state.completedModules, moduleId];
  }
  saveProgress(state);
  return state;
}

export function isModuleDone(moduleId: ModuleId): boolean {
  return loadProgress().completedModules.includes(moduleId);
}

export function setQuizScore(correct: number, total: number): ProgressState {
  const state = loadProgress();
  state.quizScore = { correct, total };
  saveProgress(state);
  return state;
}

export function getQuizScore(): { correct: number; total: number } | undefined {
  return loadProgress().quizScore;
}

export function setTrainingScore(scenarioId: string, score: number, phases: number): ProgressState {
  const state = loadProgress();
  state.trainingScores = state.trainingScores ?? {};
  state.trainingScores[scenarioId] = { score, phases };
  saveProgress(state);
  return state;
}

export function getTrainingScore(scenarioId: string): { score: number; phases: number } | undefined {
  return (loadProgress().trainingScores ?? {})[scenarioId];
}

export function resetProgress(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* Storage kann in privaten Kontexten blockiert sein. */
  }
}

const MODULE_SLOTS = 4;
export const BIRD_LEVELS = 10;

export function getBirdLevel(state = loadProgress()): number {
  const done = Math.min(state.completedModules.length, MODULE_SLOTS);
  if (done <= 0) return 0;
  return Math.min(BIRD_LEVELS, Math.ceil((done / MODULE_SLOTS) * BIRD_LEVELS));
}
