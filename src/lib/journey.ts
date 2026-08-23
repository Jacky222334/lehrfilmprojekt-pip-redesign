/** Lokaler Fallverlauf. Keine Namen, keine E-Mails. */

export const JOURNEY_KEY = 'pip-journey-v1';
export const JOURNEY_EVENT = 'pip-journey-change';

export const CASE_PODCAST_IDS = [
  'podcast-00-erstkonsultation',
  'podcast-01-diagnose',
  'podcast-02-angehoerige',
  'podcast-03-palliativ',
  'podcast-04-transfer',
] as const;

export type CasePodcastId = (typeof CASE_PODCAST_IDS)[number];

export interface JourneyDecision {
  at: number;
  from: string;
  choiceId: string;
  to: string;
}

export interface PipJourney {
  v: 1;
  currentNodeId: string;
  history: string[];
  visitedNodeIds: string[];
  decisions: JourneyDecision[];
  debriefsReached: string[];
  podcastsHeard: Record<string, number>;
}

const empty = (startId: string): PipJourney => ({
  v: 1,
  currentNodeId: startId,
  history: [],
  visitedNodeIds: startId ? [startId] : [],
  decisions: [],
  debriefsReached: [],
  podcastsHeard: {},
});

function notify(): void {
  window.dispatchEvent(new Event(JOURNEY_EVENT));
}

export function loadJourney(startId = 'diagnose_call'): PipJourney {
  try {
    const raw = localStorage.getItem(JOURNEY_KEY);
    if (!raw) return empty(startId);
    const parsed = JSON.parse(raw) as Partial<PipJourney>;
    const visited = Array.isArray(parsed.visitedNodeIds)
      ? parsed.visitedNodeIds.filter((id): id is string => typeof id === 'string')
      : [];
    const current = typeof parsed.currentNodeId === 'string' ? parsed.currentNodeId : startId;
    return {
      v: 1,
      currentNodeId: current,
      history: Array.isArray(parsed.history) ? parsed.history.filter((id): id is string => typeof id === 'string') : [],
      visitedNodeIds: visited.includes(current) ? visited : [...visited, current],
      decisions: Array.isArray(parsed.decisions) ? parsed.decisions : [],
      debriefsReached: Array.isArray(parsed.debriefsReached)
        ? parsed.debriefsReached.filter((id): id is string => typeof id === 'string')
        : [],
      podcastsHeard:
        parsed.podcastsHeard && typeof parsed.podcastsHeard === 'object' ? parsed.podcastsHeard : {},
    };
  } catch {
    return empty(startId);
  }
}

export function saveJourney(state: PipJourney): void {
  try {
    localStorage.setItem(JOURNEY_KEY, JSON.stringify(state));
    notify();
  } catch {
    /* voll / privat */
  }
}

export function rememberVisit(nodeId: string): PipJourney {
  const state = loadJourney();
  state.currentNodeId = nodeId;
  if (!state.visitedNodeIds.includes(nodeId)) {
    state.visitedNodeIds = [...state.visitedNodeIds, nodeId];
  }
  saveJourney(state);
  return state;
}

export function rememberMove(fromId: string, toId: string, history: string[]): PipJourney {
  const state = loadJourney();
  state.currentNodeId = toId;
  state.history = history;
  if (!state.visitedNodeIds.includes(toId)) {
    state.visitedNodeIds = [...state.visitedNodeIds, toId];
  }
  saveJourney(state);
  return state;
}

export function rememberDecision(from: string, choiceId: string, to: string, history: string[]): PipJourney {
  const state = rememberMove(from, to, history);
  state.decisions = [...state.decisions, { at: Date.now(), from, choiceId, to }];
  saveJourney(state);
  return state;
}

export function rememberDebrief(nodeId: string): PipJourney {
  const state = loadJourney();
  if (!state.debriefsReached.includes(nodeId)) {
    state.debriefsReached = [...state.debriefsReached, nodeId];
  }
  if (!state.visitedNodeIds.includes(nodeId)) {
    state.visitedNodeIds = [...state.visitedNodeIds, nodeId];
  }
  saveJourney(state);
  return state;
}

export function rememberPodcastHeard(episodeId: string): PipJourney {
  const state = loadJourney();
  state.podcastsHeard = { ...state.podcastsHeard, [episodeId]: Date.now() };
  saveJourney(state);
  return state;
}

export function wasPodcastHeard(episodeId: string, state = loadJourney()): boolean {
  return Boolean(state.podcastsHeard[episodeId]);
}

export function resetJourneyPosition(startId = 'diagnose_call'): PipJourney {
  const state = loadJourney(startId);
  state.currentNodeId = startId;
  state.history = [];
  saveJourney(state);
  return state;
}
