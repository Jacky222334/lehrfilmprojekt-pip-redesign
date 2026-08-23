/** Vier feste Wissensfedern pro Debrief. Gehören ins Nest, unlöschbar. */

export type FeatherColor = 'blue' | 'orange' | 'green' | 'purple';

export interface OfferedFeather {
  id: string;
  text: string;
  color: FeatherColor;
}

export const FEATHER_SRC: Record<FeatherColor, string> = {
  blue: '/ui/nest/feder-blue.png?v=drawn',
  orange: '/ui/nest/feder-orange.png?v=drawn',
  green: '/ui/nest/feder-green.png?v=drawn',
  purple: '/ui/nest/feder-purple.png?v=drawn',
};

export const OWN_FEATHER_SRC = '/ui/nest/feder-yellow.png?v=drawn';
export const EGG_SRC = '/ui/nest/ei.png';

export const NEST_PODCASTS = [
  { nodeId: 'debrief_erstkonsultation', label: 'Podcast 0 Erstkonsultation' },
  { nodeId: 'debrief_diagnose', label: 'Podcast 1 Diagnose' },
  { nodeId: 'debrief_angehoerige', label: 'Podcast 2 Angehörige' },
  { nodeId: 'debrief_palliativ', label: 'Podcast 3 Palliativ' },
  { nodeId: 'debrief_transfer', label: 'Podcast 4 Transfer' },
] as const;

export const offeredFeathers: Record<string, OfferedFeather[]> = {
  debrief_erstkonsultation: [
    { id: 'e1', color: 'blue', text: 'Zwei Angebote in einem Satz: Befund und Sorge. Zuerst die Sorge aufnehmen.' },
    { id: 'e2', color: 'orange', text: 'Nach dem Krebs-Wort eine Pause — bevor der Fragenkatalog beginnt.' },
    { id: 'e3', color: 'purple', text: 'Die Untersuchung fällt nicht aus. Sie kommt eine Atmung später.' },
    { id: 'e4', color: 'green', text: 'Der Knoten wird nicht unsicherer, wenn die Angst zuerst Platz hat.' },
  ],
  debrief_diagnose: [
    { id: 'd1', color: 'blue', text: 'Nach einer schlechten Nachricht braucht es Raum für Reaktion.' },
    { id: 'd2', color: 'orange', text: 'Nicht sofort beruhigen — zuerst verstehen, was die Patientin beschäftigt.' },
    { id: 'd3', color: 'purple', text: 'SPIKES ist ein Geländer, kein Gesprächsskript.' },
    { id: 'd4', color: 'green', text: 'Klarheit und Empathie sind keine Gegensätze.' },
  ],
  debrief_angehoerige: [
    { id: 'a1', color: 'blue', text: 'Zuerst die Frage hinter dem Satz klären — dann informieren.' },
    { id: 'a2', color: 'orange', text: 'Welche Information braucht das Gegenüber gerade?' },
    { id: 'a3', color: 'purple', text: 'Emotion heisst nicht automatisch: keine Fakten.' },
    { id: 'a4', color: 'green', text: '«Haben Sie Fragen?» kommt oft zu früh.' },
  ],
  debrief_palliativ: [
    { id: 'p1', color: 'blue', text: 'Nicht jede Not lässt sich lösen; sie muss wahrgenommen werden.' },
    { id: 'p2', color: 'orange', text: 'Validieren, ohne so zu tun, als verstünde man alles.' },
    { id: 'p3', color: 'purple', text: 'Empathie oder Behandlung ist die falsche Alternative.' },
    { id: 'p4', color: 'green', text: 'Bleiben, zuhören, Symptome behandeln.' },
  ],
  debrief_transfer: [
    { id: 't1', color: 'blue', text: 'Absicht ist nicht Wirkung.' },
    { id: 't2', color: 'orange', text: 'Gute Kommunikation beginnt mit Wahrnehmen.' },
    { id: 't3', color: 'purple', text: 'Ein konkreter Satz statt «ich wäre empathischer».' },
    { id: 't4', color: 'green', text: 'Was kommt beim Gegenüber tatsächlich an?' },
  ],
};

export const FEATHERS_PER_PODCAST = 4;
