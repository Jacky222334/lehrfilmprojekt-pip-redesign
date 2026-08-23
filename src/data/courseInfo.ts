/** Kursinfos für Studierende. Quelle: Kursprogramm HS 2025, PSM / R. von Orelli. */

export const COURSE_PDF = '/docs/Kurs-KI-Programm-Studierende-HS2025.pdf';

export const courseInfo = {
  title: 'Kommunikation und Interaktion',
  short: 'Kurs KI (POL)',
  semester: '1. Studienjahr · Herbstsemester 2025',
  chair: 'Psychosoziale Medizin, Prof. Dr. med. Roland von Känel',
  welcome:
    'Einführungskurs Ärztliche Kommunikation im 1. Studienjahr Human-, Zahn- oder chiropraktische Medizin. Die Themen werden zu Hause vorbereitet. Im Präsenzunterricht wird das Wissen angewendet.',
  notes: [
    'Kursunterlagen und Arbeitsblätter selbst ausdrucken. Schreibzeug und Papier mitbringen.',
    'Krank oder Unfall: Dozierende/n informieren, in Kopie silvia.enzler@usz.ch.',
    'Liste mit den Mailadressen der Gruppe und der/des Dozierenden anlegen.',
  ],
  structure: [
    'Fünf Nachmittage im wöchentlichen Abstand, je etwa 20 Minuten Vor- und Nachbereitung.',
    'Start nach der Einführungsvorlesung «Grundlagen der Psychosozialen Medizin I» am 23.9.2025.',
    'Nachmittage 1, 3 und 5: Präsenz mit Dozent/in im Lernzentrum Luegisland.',
    'Nachmittag 2: Selbststudium der Gruppe im Lernzentrum. Nachmittag 4: Dialysezentrum (Zeit und Adresse per Mail).',
    'Am Ende der Selbststudiumstage ein Protokoll an Dozierende und die eigene Gruppe schicken.',
  ],
  place: {
    name: 'Lernzentrum Luegisland',
    address: 'Luegislandstrasse 31, 8051 Zürich',
    transit: 'Tram 9 oder 7, Haltestelle Schörlistrasse',
    dialysis:
      'Nachmittag 4: pünktlich als Gruppe, sauberer Berufsmantel. Zeit und Anschrift kommen per Mail — sie richten sich nach dem Zentrum, nicht nach der üblichen Kurszeit.',
  },
  absences:
    'Es gilt die Regelung des Studiendekanats. Kurzfristige Absenz: Kurskoordinatorin silvia.enzler@usz.ch und eigene/n Dozierende/n.',
  literature: [
    'Kessler, Henrik: Medizinische Psychologie und Soziologie, Thieme 2021 (E-Book über die Hauptbibliothek UZH).',
    'Hansen et al.: Placebo und Nocebo. Internist 2017.',
    'Houchens et al.: Effect of Clinician Posture on Patient Perceptions. JGIM 2024.',
    'Ramani et al.: Twelve tips to promote a feedback culture. Medical Teacher 2019.',
    'Fasnacht: Ärztliche Kommunikation — Mit Kopf, Herz und Hand. SÄZ 2021.',
  ],
  literatureNote:
    'Artikel und Videos stehen auf VAM. PIP ersetzt VAM/OLAT nicht.',
  days: [
    {
      id: 'n1',
      label: '1. Nachmittag',
      kind: 'Präsenz',
      prep: 'Fasnacht-Artikel lesen. Video «Neue Wege in der Arzt-Patient-Kommunikation» (Planet Wissen / WDR). Notizen: formal, Inhalt, Gefühl, Fragen.',
    },
    {
      id: 'n2',
      label: '2. Nachmittag',
      kind: 'Selbststudium',
      prep: 'DocCom, Fallbeispiel III «Vergessliche Dame». Journal Club zu Kessler 5.4/5.5. Rollenspiel Notfall/Schenkelhals. Protokoll an Gruppe und Dozierende.',
    },
    {
      id: 'n3',
      label: '3. Nachmittag',
      kind: 'Präsenz',
      prep: 'Buddeberg 6.7.1–6.7.3, Regeln guter Kommunikation. Video «Herausforderungen im Arzt-Patienten-Gespräch» (Stiftung Gesundheitswissen).',
    },
    {
      id: 'n4',
      label: '4. Nachmittag',
      kind: 'Dialysezentrum',
      prep: 'Zwei Videos zur Dialyse ansehen, drei Fragebögen vorbereiten (Patient/in, Fachperson, Beobachtung). 3×30 Minuten Posten, danach Kurzprotokolle.',
    },
    {
      id: 'n5',
      label: '5. Nachmittag',
      kind: 'Präsenz',
      prep: 'VAM: Feedback-Schulung und Mini-CEX. Ramani-Artikel; eine Person bereitet das Inputreferat vor.',
    },
  ],
  extras: [
    {
      label: 'SAMW Leitfaden Kommunikation',
      href: 'https://www.samw.ch/de/Publikationen/Leitfaden-fuer-die-Praxis.html',
    },
  ],
  contacts: [
    { role: 'Kurskoordination', name: 'Silvia Enzler', mail: 'silvia.enzler@usz.ch' },
    { role: 'Kursleitung', name: 'Katja-Daniela Jordan' },
    { role: 'Lehrstuhl', name: 'Roland von Känel' },
  ],
  source: 'Kursprogramm für Studierende, HS 2025 (PSM / R. von Orelli, 28.8.2025)',
  flight: {
    carrier: 'BirdFly',
    carrierLegal: 'BirdFly Gesellschaft',
    gate: 'Careum',
    boarding: '23.9.2025',
    boardingNote: 'Start nach der Einführungsvorlesung PSM I (Kursprogramm Studierende HS 2025).',
    from: 'Careum',
    to: 'Wittwer',
    code: 'PIP',
  },
} as const;

export const PIP_COURSE_EVENT = 'pip-course-open';

export function openCourseInfo() {
  window.dispatchEvent(new Event(PIP_COURSE_EVENT));
}
