import type { QuizDifficulty, QuizQuestion } from '@/types';

const baseQuestionContent: Omit<QuizQuestion, 'difficulty'>[] = [
  {
    id: 'q_empfang_1',
    question: 'Was ist beim Erstdiagnose-Anruf am wichtigsten?',
    options: [
      'Alle Befunde sofort nennen',
      'Zeit und Raum geben, Termin anbieten',
      'Nur schriftlich informieren',
      'Angehörige zuerst informieren',
    ],
    correctIndex: 1,
    explanation: 'Eine Erstdiagnose am Telefon überfordert meist. Persönliches Gespräch anbieten.',
  },
  {
    id: 'q_empfang_2',
    question: 'Wie lange sollte man nach der Diagnose schweigen?',
    options: [
      'Gar nicht — Information muss weiter',
      'Mindestens 30 Sekunden aushalten',
      'Bis die Patientin etwas sagt oder fragt',
      'Bis der Arzt weiterredet',
    ],
    correctIndex: 2,
    explanation: 'Schweigen ist Raum, keine Leere. Die Patientin bestimmt das Tempo.',
  },
  {
    id: 'q_empfang_3',
    question: 'Was vermeidet man in der Erstkonsultation?',
    options: [
      'Offene Fragen',
      'Medizinische Fachbegriffe ohne Erklärung',
      'Empathisches Zuhören',
      'Einen Folgekontakt anzubieten',
    ],
    correctIndex: 1,
    explanation: 'Fachjargon im ersten Moment erzeugt Distanz und Angst.',
  },
  {
    id: 'q_spr_1',
    question: 'Wofür steht das "S" in SPIKES?',
    options: ['Strategy', 'Setting', 'Silence', 'Summary'],
    correctIndex: 1,
    explanation: 'Setting: Rahmen schaffen — Raum, Zeit, ungestört, sitzen.',
  },
  {
    id: 'q_spr_2',
    question: 'Welcher Schritt prüft, was die Patientin schon weiss?',
    options: ['Knowledge', 'Perception', 'Invitation', 'Emotion'],
    correctIndex: 1,
    explanation: 'Perception: Vorwissen und Erwartungen erfragen, bevor man informiert.',
  },
  {
    id: 'q_spr_3',
    question: 'Was folgt auf die Wissensvermittlung (Knowledge)?',
    options: ['Strategy/Summary', 'Emotion', 'Setting', 'Invitation'],
    correctIndex: 1,
    explanation: 'Auf Knowledge folgt Emotion — Reaktionen Raum geben, benennen.',
  },
  {
    id: 'q_spr_4',
    question: 'Eine gute "Warning shot" lautet:',
    options: [
      'Es gibt leider schlechte Nachrichten',
      'Ich muss Ihnen etwas Schweres sagen',
      'Beide Formulierungen sind geeignet',
      'Ich habe keine guten Neuigkeiten',
    ],
    correctIndex: 2,
    explanation: 'Vorwarnung signalisiert: jetzt kommt Schwergewichtiges.',
  },
  {
    id: 'q_fam_1',
    question: 'Wer entscheidet, wer zum Gespräch dazu darf?',
    options: [
      'Immer die Ärztin',
      'Die Patientin (mit ihrer Zustimmung)',
      'Die Angehörigen selbst',
      'Das Pflegepersonal',
    ],
    correctIndex: 1,
    explanation: 'Die Patientin bestimmt, wer dabei ist — ausser in akuten Notfällen.',
  },
  {
    id: 'q_fam_2',
    question: 'Was hilft, wenn Angehörige uneinig sind?',
    options: [
      'Schnell eine Entscheidung treffen',
      'Rollen klären, Fragen sammeln, gemeinsam abwägen',
      'Die lauteste Meinung folgen',
      'Familie aus dem Gespräch ausschliessen',
    ],
    correctIndex: 1,
    explanation: 'Struktur im Gespräch reduziert Konflikt und schafft Vertrauen.',
  },
  {
    id: 'q_fam_3',
    question: 'Angehörige sind oft…',
    options: [
      'Co-Experten für die Lebenswelt der Patientin',
      'Störung im klinischen Ablauf',
      'Unwichtig für Therapieentscheide',
      'Nur rechtliche Vertreter',
    ],
    correctIndex: 0,
    explanation: 'Sie kennen Alltag, Werte und Sorgen der Patientin oft besser als die Klinik.',
  },
  {
    id: 'q_nacht_1',
    question: 'Was ist bei einem Krisenanruf nachts wichtig?',
    options: [
      'Sofort lösen, was geht',
      'Klar sagen, was jetzt möglich ist — und was morgen folgt',
      'Anruf ignorieren bis Dienstbeginn',
      'Immer an Notfallpsychiatrie weiterleiten',
    ],
    correctIndex: 1,
    explanation: 'Grenzen und nächste Schritte transparent machen schafft Sicherheit.',
  },
  {
    id: 'q_nacht_2',
    question: 'Was bedeutet "Nicht-Antworten" für die Patientin?',
    options: [
      'Nichts — sie versteht es sachlich',
      'Eine Botschaft: du bist nicht erreichbar',
      'Dass sie zu spät anruft',
      'Dass der Fall nicht wichtig ist',
    ],
    correctIndex: 1,
    explanation: 'Schweigen und Weiterleitung werden als Zurückweisung erlebt.',
  },
  {
    id: 'q_nacht_3',
    question: 'Erreichbarkeit ist primär eine Frage der…',
    options: ['Dienstplanung', 'Haltung', 'Technik', 'Hierarchie'],
    correctIndex: 1,
    explanation: 'Technik und Plan sind Werkzeuge — die Haltung entscheidet.',
  },
  {
    id: 'q_ruh_1',
    question: 'Was reicht am Sterbebett oft völlig aus?',
    options: ['Viel Reden', 'Präsenz — Sitzen, Dasein', 'Ständige Massnahmen', 'Ablenkung'],
    correctIndex: 1,
    explanation: 'Präsenz ist die wirksamste Form von Begleitung am Lebensende.',
  },
  {
    id: 'q_ruh_2',
    question: 'Handeln am Sterbebett kann auch…',
    options: [
      'Flucht vor dem Abschied sein',
      'Immer richtig sein',
      'Nie schaden',
      'Überflüssig sein',
    ],
    correctIndex: 0,
    explanation: 'Aktionsmodus kann unbewusste Vermeidung von Trauer und Ohnmacht sein.',
  },
  {
    id: 'q_ruh_3',
    question: 'Reflexion nach Sterbebegleitung hilft vor allem für…',
    options: [
      'Dokumentation',
      'Den Transfer in die nächste Begegnung',
      'Hierarchie',
      'Abrechnung',
    ],
    correctIndex: 1,
    explanation: 'Reflexion macht Haltung greifbar und für künftige Situationen verfügbar.',
  },
];

interface OxfordQuestion {
  id: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  stufe: QuizDifficulty;
}

interface OxfordPayload {
  fragen: OxfordQuestion[];
}

// Railway build note:
// The previous import referenced a JSON file outside this repository root.
// That breaks containerized CI builds. Keep deploy stable with a local fallback.
const oxfordPayload: OxfordPayload = { fragen: [] };

const mediumBaseIds = new Set([
  'q_empfang_2',
  'q_spr_3',
  'q_spr_4',
  'q_fam_2',
  'q_fam_3',
  'q_nacht_2',
  'q_ruh_3',
]);

const hardBaseIds = new Set([
  'q_nacht_3',
  'q_ruh_2',
]);

const baseQuizQuestions: QuizQuestion[] = baseQuestionContent.map((question) => ({
  ...question,
  difficulty: hardBaseIds.has(question.id)
    ? 'schwer'
    : mediumBaseIds.has(question.id)
      ? 'mittel'
      : 'leicht',
}));

const oxfordQuizQuestions: QuizQuestion[] = (oxfordPayload.fragen ?? [])
  .filter((q) => Array.isArray(q.options) && q.options.length >= 2)
  .map((q) => ({
    id: `oxford_${q.id}`,
    question: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    difficulty: q.stufe,
  }));

export const quizQuestions: QuizQuestion[] = [
  ...baseQuizQuestions,
  ...oxfordQuizQuestions,
];

