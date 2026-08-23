export type EarType = 'sach' | 'selbst' | 'beziehung' | 'appell';
export type TetrominoShape = 'I' | 'O' | 'T' | 'L' | 'J' | 'S' | 'Z';

export interface FourEarsItem {
  id: string;
  text: string;
  ear: EarType;
  shape: TetrominoShape;
  hint: string;
}

export const EAR_LABELS: Record<EarType, string> = {
  sach: 'Sachohr',
  selbst: 'Selbstoffenbarung',
  beziehung: 'Beziehungsohr',
  appell: 'Appellohr',
};

export const EAR_ICONS: Record<EarType, string> = {
  sach: '📋',
  selbst: '🫀',
  beziehung: '🤝',
  appell: '📣',
};

export const FOUR_EARS_ITEMS: FourEarsItem[] = [
  { id: 's1', text: 'Die Visite beginnt um 08:30 Uhr.', ear: 'sach', shape: 'I', hint: 'Nüchterne Information' },
  { id: 's2', text: 'Das Fieber liegt bei 39,1 Grad.', ear: 'sach', shape: 'O', hint: 'Messbarer Befund' },
  { id: 's3', text: 'Der Befund ist seit gestern unverändert.', ear: 'sach', shape: 'T', hint: 'Beobachtbare Tatsache' },
  { id: 's4', text: 'Der Termin wurde auf Dienstag verschoben.', ear: 'sach', shape: 'L', hint: 'Organisatorische Information' },
  { id: 's5', text: 'Im Zimmer 12 wartet noch ein Laborresultat.', ear: 'sach', shape: 'J', hint: 'Was ist der Fall?' },
  { id: 's6', text: 'Die Medikation wurde heute angepasst.', ear: 'sach', shape: 'S', hint: 'Sachstand ohne Wertung' },
  { id: 'se1', text: 'Ich bin gerade ziemlich unsicher.', ear: 'selbst', shape: 'S', hint: 'Was zeigt die Person von sich?' },
  { id: 'se2', text: 'Mich belastet dieses Gespräch sehr.', ear: 'selbst', shape: 'Z', hint: 'Inneres Erleben' },
  { id: 'se3', text: 'Ich habe Angst, etwas zu übersehen.', ear: 'selbst', shape: 'T', hint: 'Gefühl und Sorge' },
  { id: 'se4', text: 'Ich brauche kurz Zeit zum Sammeln.', ear: 'selbst', shape: 'O', hint: 'Eigener Zustand' },
  { id: 'se5', text: 'Heute bin ich mit meinem Akku bei zwölf Prozent.', ear: 'selbst', shape: 'I', hint: 'Selbstaussage mit Klinik-Humor' },
  { id: 'se6', text: 'Ich merke, dass mich das gerade nervös macht.', ear: 'selbst', shape: 'J', hint: 'Offengelegtes Gefühl' },
  { id: 'b1', text: 'Du hörst mir heute aufmerksam zu.', ear: 'beziehung', shape: 'L', hint: 'Wie sehe ich dich?' },
  { id: 'b2', text: 'Du nimmst meine Sorge nicht ernst.', ear: 'beziehung', shape: 'J', hint: 'Aussage über das Gegenüber' },
  { id: 'b3', text: 'Mit dir kann ich offen sprechen.', ear: 'beziehung', shape: 'O', hint: 'Beziehungsqualität' },
  { id: 'b4', text: 'Du wirkst gerade sehr distanziert.', ear: 'beziehung', shape: 'I', hint: 'Wahrnehmung des Gegenübers' },
  { id: 'b5', text: 'Bei dir fühle ich mich gut aufgehoben.', ear: 'beziehung', shape: 'T', hint: 'Wie stehen wir zueinander?' },
  { id: 'b6', text: 'Du klingst, als hättest du schon drei Nachtdienste.', ear: 'beziehung', shape: 'Z', hint: 'Augenzwinkernde Beziehungsaussage' },
  { id: 'a1', text: 'Bitte erklär mir den Plan in Ruhe.', ear: 'appell', shape: 'T', hint: 'Was soll jetzt geschehen?' },
  { id: 'a2', text: 'Schick mir die Werte bis 14 Uhr.', ear: 'appell', shape: 'I', hint: 'Konkrete Handlungsaufforderung' },
  { id: 'a3', text: 'Lass uns jetzt den nächsten Schritt festlegen.', ear: 'appell', shape: 'Z', hint: 'Einladung zum Handeln' },
  { id: 'a4', text: 'Frag bitte nach, wenn etwas unklar ist.', ear: 'appell', shape: 'S', hint: 'Erwünschtes Verhalten' },
  { id: 'a5', text: 'Hol bitte kurz den Oberarzt dazu.', ear: 'appell', shape: 'L', hint: 'Direkter Auftrag' },
  { id: 'a6', text: 'Atme einmal durch, bevor du auf Senden klickst.', ear: 'appell', shape: 'O', hint: 'Charmanter Imperativ' },
];
