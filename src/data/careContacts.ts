export interface CareContact {
  id: string;
  label: string;
  description: string;
  phone?: string;
  email?: string;
  hours: string;
  urgent: boolean;
  birdSrc: string;
  birdName: string;
}

export const careContacts: CareContact[] = [
  {
    id: 'notfall',
    label: 'Notfall 144',
    description: 'Akute medizinische oder psychische Notlage',
    phone: '144',
    hours: '24/7',
    urgent: true,
    birdSrc: '/ui/eule/point.png',
    birdName: 'Alarm-Eule',
  },
  {
    id: 'dargebotene-hand',
    label: 'Die Dargebotene Hand 143',
    description: 'Telefonseelsorge — anonym, kostenlos, rund um die Uhr',
    phone: '143',
    hours: '24/7',
    urgent: true,
    birdSrc: '/ui/eule/wave.png',
    birdName: 'Ruf-Eule',
  },
  {
    id: 'dekanat',
    label: 'Dekanat Studierendenberatung',
    description: 'Studienkrisen, Belastung, Organisation',
    phone: '+41 44 634 11 11',
    email: 'dekanat-medizin@example.uzh.ch',
    hours: 'Mo–Fr, 9:00–17:00',
    urgent: false,
    birdSrc: '/ui/eule/think.png',
    birdName: 'Büro-Eule',
  },
  {
    id: 'psy-beratung',
    label: 'Psychologische Beratung UZH',
    description: 'Vereinbarung eines Gesprächstermins',
    phone: '+41 44 634 28 70',
    email: 'psy-beratung@example.uzh.ch',
    hours: 'Mo–Fr, 10:00–16:00',
    urgent: false,
    birdSrc: '/ui/eule/welcome.png',
    birdName: 'Zuhör-Eule',
  },
  {
    id: 'gross-pip',
    label: 'Gross-Pip · Silvia Enzler',
    description: 'Silvia führt den Kurs und wacht als Gross-Pip darüber, dass Pip richtig piept. Bei Sorgen rund um den Kurs, den Inhalt oder wenn etwas nicht stimmt — melde dich bei ihr.',
    phone: '+41 44 634 22 22',
    email: 'silvia.enzler@example.uzh.ch',
    hours: 'Mo–Fr, 8:00–17:00',
    urgent: false,
    birdSrc: '/ui/pips/pip-doctor.gif',
    birdName: 'Gross-Pip',
  },
  {
    id: 'pip-feedback',
    label: 'Feedback an Pip',
    description: 'Kurze Mail — was belastet dich im Training?',
    email: 'pip-feedback@example.uzh.ch',
    hours: 'Antwort innerhalb 3 Tagen',
    urgent: false,
    birdSrc: '/ui/pips/pip-sing.gif',
    birdName: 'Pip',
  },
];

export const pipCareLine = 'Ich nehme dich ernst. Wenn dir etwas auf dem Herzen liegt, kannst du zu Silvia gehen — sie ist Gross-Pip und passt auf, dass ich richtig piepe.';

export const PIP_CARE_EVENT = 'pip-care-open';

export function openPipCare() {
  window.dispatchEvent(new Event(PIP_CARE_EVENT));
}
