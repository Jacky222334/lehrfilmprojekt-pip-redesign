import type {
  TrainingScenario,
  TrainingPhase,
  TrainingPhaseStatus,
  TrainingResult,
} from '@/types';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:()",„“«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function containsWord(haystack: string, needle: string): boolean {
  const normalizedNeedle = normalize(needle);
  if (normalizedNeedle.includes(' ')) {
    return haystack.includes(normalizedNeedle);
  }
  const tokens = haystack.split(' ');
  return tokens.some((t) => t.startsWith(normalizedNeedle) || t === normalizedNeedle);
}

export function evaluatePhase(
  userText: string,
  phase: TrainingPhase,
): { status: TrainingPhaseStatus; score: number; matched: string[]; avoided: boolean } {
  const text = normalize(userText);
  let score = 0;
  const matched: string[] = [];

  for (const kw of phase.expectedKeywords) {
    if (containsWord(text, kw.word)) {
      score += kw.weight;
      matched.push(kw.word);
    }
  }

  let avoided = true;
  for (const avoid of phase.avoidKeywords) {
    if (containsWord(text, avoid)) {
      avoided = false;
      break;
    }
  }

  if (text.split(' ').length < 3) {
    return { status: 'poor', score: 0, matched, avoided };
  }

  let status: TrainingPhaseStatus;
  if (score >= 2 && avoided) {
    status = 'good';
  } else if ((score >= 1 && avoided) || (score >= 2 && !avoided)) {
    status = 'okay';
  } else {
    status = 'poor';
  }

  return { status, score, matched, avoided };
}

export function feedbackForPhase(
  status: TrainingPhaseStatus,
  phase: TrainingPhase,
): string {
  switch (status) {
    case 'good':
      return phase.goodFeedback;
    case 'okay':
      return phase.okayFeedback;
    case 'poor':
      return phase.poorFeedback;
    default:
      return phase.poorFeedback;
  }
}

export function computeResult(
  scenario: TrainingScenario,
  phaseResults: TrainingPhaseStatus[],
): TrainingResult {
  const weights: Partial<Record<TrainingPhaseStatus, number>> = {
    good: 2,
    okay: 1,
    poor: 0,
  };
  const safeWeights = (s: TrainingPhaseStatus): number => weights[s] ?? 0;
  const totalScore = phaseResults.reduce((sum, s) => sum + safeWeights(s), 0);
  const maxScore = scenario.phases.length * 2;
  return {
    scenarioId: scenario.id,
    phaseResults,
    totalScore,
    maxScore,
  };
}

export function resultGrade(result: TrainingResult): string {
  const pct = result.totalScore / result.maxScore;
  if (pct >= 0.85) return 'Sehr stark';
  if (pct >= 0.65) return 'Gut';
  if (pct >= 0.4) return 'Braucht Übung';
  return 'Nochmal versuchen';
}
