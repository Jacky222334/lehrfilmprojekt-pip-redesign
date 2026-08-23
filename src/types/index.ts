export type ModuleId = 'film' | 'agent' | 'quiz' | 'podcast';

export interface ModuleDef {
  id: ModuleId;
  title: string;
  subtitle: string;
  hrefPattern: string;
  icon: 'film' | 'agent' | 'quiz' | 'podcast';
}

export type CstNodeKind = 'scene' | 'debrief' | 'end';

export interface CstChoice {
  id: string;
  label: string;
  goTo: string;
}

export interface CstDebrief {
  episodeId: string;
  question: string;
  merksatz: string;
  transferQuestion?: string;
  recallFrom?: string;
  recallLabel?: string;
}

export interface CstNode {
  id: string;
  title: string;
  videoLabel: string;
  videoSrc?: string;
  companionTip?: string;
  choices?: CstChoice[];
  next?: string;
  debrief?: CstDebrief;
  kind: CstNodeKind;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: QuizDifficulty;
}

export type QuizDifficulty = 'leicht' | 'mittel' | 'schwer';

export interface PodcastEpisode {
  id: string;
  series: string;
  title: string;
  duration: string;
  audioSrc: string;
  description: string;
  coverSrc?: string;
  coverAlt?: string;
}

export interface ProgressState {
  quizScore?: { correct: number; total: number };
  completedModules: ModuleId[];
  trainingScores: Record<string, { score: number; phases: number }>;
}

export type TrainingPhaseStatus = 'pending' | 'good' | 'okay' | 'poor';

export interface TrainingKeyword {
  word: string;
  weight: number;
}

export interface TrainingPhase {
  id: string;
  npcLine: string;
  hint: string;
  expectedKeywords: TrainingKeyword[];
  avoidKeywords: string[];
  goodFeedback: string;
  okayFeedback: string;
  poorFeedback: string;
  npcFollowUp?: string;
}

export interface TrainingScenario {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  npcName: string;
  npcRole: string;
  phases: TrainingPhase[];
  debrief: string;
}

export interface TrainingMessage {
  id: string;
  role: 'npc' | 'user' | 'system';
  text: string;
}

export interface TrainingResult {
  scenarioId: string;
  phaseResults: TrainingPhaseStatus[];
  totalScore: number;
  maxScore: number;
}
