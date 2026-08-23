import type { CstNode } from '@/types';

/**
 * CST-Verlinkung (durchklicken, ohne Räume).
 * Gute Wahl nach dem empathischen Start → SPIKES.
 * Telefonweg → unsensibler Klinikstart, dort noch Reparatur möglich.
 */
const V = {
  diagnose_call: '/videos/psychoonkologie/anfang-empathisch.mp4',
  telefon_akut: '/videos/psychoonkologie/telefonat-unempathisch.mp4',
  klinik_vorbereitung: '/videos/psychoonkologie/anfang-unsensibel.mp4',
  diagnose_spike: '/videos/psychoonkologie/spike-professionell.mp4',
  diagnose_unsensibel: '/videos/psychoonkologie/bad-unsensibel.mp4',
  familie_therapieplan: '/videos/psychoonkologie/gespraech-ehemann-empathisch.mp4',
  familie_kommunikationsbruch:
    '/videos/psychoonkologie/weitere-informationen-schlechte-kommunikation.mp4',
  rezidiv_ueberleitung: '/videos/psychoonkologie/weitere-schritte-gute-information.mp4',
  nachtanruf_gut: '/videos/psychoonkologie/ehemann-ruft-verzweifelt-an.mp4',
  nachtanruf_kritisch: '/videos/psychoonkologie/ueberlegt-ob-er-anrufen-soll.mp4',
  sterbebett_empathisch: '/videos/psychoonkologie/am-sterbebett-empathisch.mp4',
  sterbebett_unempathisch: '/videos/psychoonkologie/am-sterbebett-unempathisch.mp4',
  patientin_verstorben: '/videos/psychoonkologie/patientin-ist-verstorben.mp4',
  wittwer_folge: '/videos/psychoonkologie/wittwer-wird-sediert.mp4',
} as const;

export const CST_START_ID = 'diagnose_call';

export const cstNodes: Record<string, CstNode> = {
  diagnose_call: {
    id: 'diagnose_call',
    title: 'Erstkonsultation: tastbarer Knoten in der Brust',
    videoLabel: '1) Erstkonsultation',
    videoSrc: V.diagnose_call,
    companionTip:
      'Achte darauf, ob die Patientin zuerst erzählen darf und ob ihre Angst ernst genommen wird.',
    next: 'debrief_erstkonsultation',
    kind: 'scene',
  },
  debrief_erstkonsultation: {
    id: 'debrief_erstkonsultation',
    title: 'Debrief: Erstkonsultation',
    videoLabel: 'Debrief Erstkonsultation',
    companionTip: 'Zuerst dein Urteil. Der Podcast kommt danach.',
    next: 'diagnose_entscheidung',
    kind: 'debrief',
    debrief: {
      episodeId: 'podcast-00-erstkonsultation',
      question:
        'Die Patientin sagt: „Ich habe Angst, dass es Krebs sein könnte.“ Was wäre dein erster Satz gewesen — bevor du nach Grösse und Familie fragst?',
      merksatz: 'Wahrnehmen. Warten. Dann die Untersuchung.',
      transferQuestion: 'Schreibe genau diesen Satz auf.',
    },
  },
  diagnose_entscheidung: {
    id: 'diagnose_entscheidung',
    title: 'Wie soll die Diagnose mitgeteilt werden?',
    videoLabel: '1b) Nächster Schritt',
    companionTip:
      'Die Angst war im ersten Satz. Jetzt: persönlich in der Klinik, oder sofort ans Telefon?',
    choices: [
      {
        id: 'call_1',
        label: 'Sofort telefonisch informieren.',
        goTo: 'telefon_akut',
      },
      {
        id: 'call_2',
        label: 'Zeitnahes Klinikgespräch im geschützten Rahmen.',
        goTo: 'diagnose_spike',
      },
      {
        id: 'call_3',
        label: 'Psychoonkologie einbeziehen; Mitteilung persönlich planen.',
        goTo: 'diagnose_spike',
      },
    ],
    kind: 'scene',
  },
  telefon_akut: {
    id: 'telefon_akut',
    title: 'Konsequenz: Diagnose am Telefon',
    videoLabel: '2a) Akute Telefonmitteilung',
    videoSrc: V.telefon_akut,
    companionTip: 'Information ohne geschütztes Setting. Als Nächstes der Kliniktermin.',
    next: 'klinik_vorbereitung',
    kind: 'scene',
  },
  klinik_vorbereitung: {
    id: 'klinik_vorbereitung',
    title: 'Kliniktermin: unsensibler Untersuchungsbeginn',
    videoLabel: '2b) Diagnosegespräch in der Klinik',
    videoSrc: V.klinik_vorbereitung,
    companionTip:
      'Der Start war holprig. Jetzt kannst du strukturiert (SPIKES) nachsteuern oder unsensibel weitermachen.',
    choices: [
      {
        id: 'klinik_1',
        label: 'SPIKE-orientiert, störungsfrei und schrittweise.',
        goTo: 'diagnose_spike',
      },
      {
        id: 'klinik_2',
        label: 'Direkt und unsensibel, ohne klare Struktur.',
        goTo: 'diagnose_unsensibel',
      },
    ],
    kind: 'scene',
  },
  diagnose_spike: {
    id: 'diagnose_spike',
    title: 'Diagnosemitteilung: strukturiert / empathisch',
    videoLabel: '2c) SPIKES-Versuch',
    videoSrc: V.diagnose_spike,
    companionTip: 'Pause nach dem Diagnosewort; Informationsmenge dosieren.',
    next: 'debrief_diagnose',
    kind: 'scene',
  },
  diagnose_unsensibel: {
    id: 'diagnose_unsensibel',
    title: 'Diagnosemitteilung: unsensibel',
    videoLabel: '2d) Ungünstiger Verlauf',
    videoSrc: V.diagnose_unsensibel,
    companionTip: 'Beziehungsebene leidet. Als Nächstes das Gespräch mit der Familie.',
    next: 'debrief_diagnose',
    kind: 'scene',
  },
  familie_therapieplan: {
    id: 'familie_therapieplan',
    title: 'Angehörigengespräch: Überforderung und Ressourcen',
    videoLabel: '3) Therapie-/Prognosegespräch',
    videoSrc: V.familie_therapieplan,
    companionTip: 'WWSZ / NURSE: Gefühle, Warten, Spiegeln, Zusammenfassen.',
    choices: [
      {
        id: 'fam_1',
        label: 'Gefühle benennen und Prioritäten klären.',
        goTo: 'debrief_angehoerige',
      },
      {
        id: 'fam_2',
        label: 'Nur Sachebene und Fachsprache.',
        goTo: 'familie_kommunikationsbruch',
      },
      {
        id: 'fam_3',
        label: 'Prognose komplett vermeiden.',
        goTo: 'familie_kommunikationsbruch',
      },
    ],
    kind: 'scene',
  },
  familie_kommunikationsbruch: {
    id: 'familie_kommunikationsbruch',
    title: 'Kommunikationsbruch: Fachsprache / Abfertigen',
    videoLabel: '3a) Kommunikationslücke',
    videoSrc: V.familie_kommunikationsbruch,
    companionTip: 'Danach folgt die bessere Informationsgabe.',
    next: 'debrief_angehoerige',
    kind: 'scene',
  },
  rezidiv_ueberleitung: {
    id: 'rezidiv_ueberleitung',
    title: 'Weitere Schritte: gute Informationsgabe',
    videoLabel: '4) Rezidiv / Überleitung',
    videoSrc: V.rezidiv_ueberleitung,
    companionTip: 'Signposting, verständliche Erklärung, Sicherheitsnetz.',
    choices: [
      {
        id: 'rez_1',
        label: 'Transparent und etappenweise informieren.',
        goTo: 'nachtanruf_gut',
      },
      {
        id: 'rez_2',
        label: 'Vage und abwartend bleiben.',
        goTo: 'nachtanruf_kritisch',
      },
    ],
    kind: 'scene',
  },
  nachtanruf_gut: {
    id: 'nachtanruf_gut',
    title: 'Krisenanruf: Angehöriger ist verzweifelt',
    videoLabel: '5) Notfallanruf — gut',
    videoSrc: V.nachtanruf_gut,
    companionTip: 'Angehörige ernst nehmen — oft der verlängerte Arm der Fürsorge.',
    next: 'sterbebett_empathisch',
    kind: 'scene',
  },
  nachtanruf_kritisch: {
    id: 'nachtanruf_kritisch',
    title: 'Krisenanruf: Anruf wird nicht gehalten',
    videoLabel: '5) Notfallanruf — kritisch',
    videoSrc: V.nachtanruf_kritisch,
    companionTip: 'Nicht-Antworten sendet auch eine Botschaft.',
    choices: [
      {
        id: 'not_1',
        label: 'Validieren und klare Zustandsabfrage.',
        goTo: 'sterbebett_empathisch',
      },
      {
        id: 'not_2',
        label: 'Nur technisch informieren und vertrösten.',
        goTo: 'sterbebett_unempathisch',
      },
    ],
    kind: 'scene',
  },
  sterbebett_empathisch: {
    id: 'sterbebett_empathisch',
    title: 'Am Sterbebett: empathische Begleitung',
    videoLabel: '6) Empathisch',
    videoSrc: V.sterbebett_empathisch,
    companionTip: 'Wenig Worte, viel Präsenz.',
    next: 'debrief_palliativ',
    kind: 'scene',
  },
  sterbebett_unempathisch: {
    id: 'sterbebett_unempathisch',
    title: 'Am Sterbebett: Grenzverletzung',
    videoLabel: '6) Unempathisch',
    videoSrc: V.sterbebett_unempathisch,
    companionTip: 'Bewusst drastisches Negativbeispiel.',
    next: 'debrief_palliativ',
    kind: 'scene',
  },
  patientin_verstorben: {
    id: 'patientin_verstorben',
    title: 'Nach dem Versterben',
    videoLabel: '7) Patientin verstorben',
    videoSrc: V.patientin_verstorben,
    companionTip: 'Stille als Zäsur vor der Teamfolge.',
    next: 'wittwer_folge',
    kind: 'scene',
  },
  wittwer_folge: {
    id: 'wittwer_folge',
    title: 'Folgegeschehen beim Wittwer',
    videoLabel: '8) Wittwer-Folge',
    videoSrc: V.wittwer_folge,
    companionTip: 'Teamkommunikation und Medikationssicherheit — über Arzt-Patient hinaus.',
    next: 'debrief_transfer',
    kind: 'scene',
  },
  debrief_diagnose: {
    id: 'debrief_diagnose',
    title: 'Debrief: Diagnosemitteilung',
    videoLabel: 'Debrief 1',
    companionTip: 'Zuerst dein Urteil. Der Podcast kommt danach.',
    next: 'familie_therapieplan',
    kind: 'debrief',
    debrief: {
      episodeId: 'podcast-01-diagnose',
      question:
        'Denken Sie an die Diagnosemitteilung zurück. An welcher Stelle hätten Sie bewusst eine Pause gemacht – und was hätten Sie danach gesagt?',
      merksatz: 'Wahrnehmen. Warten. Nachfragen.',
      transferQuestion: 'Was würden Sie der Patientin jetzt konkret sagen?',
    },
  },
  debrief_angehoerige: {
    id: 'debrief_angehoerige',
    title: 'Debrief: Angehörige',
    videoLabel: 'Debrief 2',
    companionTip: 'Zuerst dein Urteil. Der Podcast kommt danach.',
    next: 'rezidiv_ueberleitung',
    kind: 'debrief',
    debrief: {
      episodeId: 'podcast-02-angehoerige',
      question:
        'Ein Angehöriger sagt: „Ich weiss überhaupt nicht, wie es jetzt weitergehen soll.“ Was würden Sie antworten, bevor Sie weitere medizinische Informationen geben?',
      merksatz: 'Zuerst die Frage hinter dem Satz klären — dann informieren.',
      transferQuestion: 'Formulieren Sie genau einen Satz — noch ohne Therapieplan.',
    },
  },
  debrief_palliativ: {
    id: 'debrief_palliativ',
    title: 'Debrief: Krise und Palliativ',
    videoLabel: 'Debrief 3',
    companionTip: 'Zuerst dein Urteil. Der Podcast kommt danach.',
    next: 'patientin_verstorben',
    kind: 'debrief',
    debrief: {
      episodeId: 'podcast-03-palliativ',
      question:
        'Die Patientin sagt: „Ich kann einfach nicht mehr.“ Was wäre Ihr erster Satz, ohne sofort zu beruhigen oder eine medizinische Lösung anzubieten?',
      merksatz: 'Bleiben, zuhören, Symptome behandeln — nicht nur reparieren.',
      transferQuestion: 'Schreiben Sie diesen ersten Satz auf.',
    },
  },
  debrief_transfer: {
    id: 'debrief_transfer',
    title: 'Debrief: Transfer',
    videoLabel: 'Debrief 4',
    companionTip: 'Zuerst dein Urteil. Der Podcast kommt danach.',
    next: 'outro',
    kind: 'debrief',
    debrief: {
      episodeId: 'podcast-04-transfer',
      question: 'Würden Sie das nach dem Verlauf des Falls heute noch gleich formulieren?',
      merksatz: 'Absicht ist nicht Wirkung. Ein konkreter Satz reicht.',
      recallFrom: 'debrief_diagnose',
      recallLabel: 'Nach der Diagnose haben Sie geschrieben:',
      transferQuestion: 'Formulieren Sie einen Satz, den Sie heute anders sagen würden.',
    },
  },
  outro: {
    id: 'outro',
    title: 'Geschafft',
    videoLabel: 'Ende',
    companionTip: 'Dein Kommunikations-Manga wartet. Speichern oder als Urkunde an dich schicken.',
    kind: 'end',
  },
};
