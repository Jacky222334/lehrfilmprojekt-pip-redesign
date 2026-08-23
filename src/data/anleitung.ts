/** Safety first · Anleitung: nur wie die App geht, plus die Knöpfe. Mehr nicht. */

export const anleitungPages = [
  {
    kind: 'comic' as const,
    id: 'comic-1',
    label: '1',
    kicker: 'Comic · Schritt 1 von 6',
    title: 'Willkommen bei PIP!',
    comicImage: '/docs/pip-comic-folgen/folge-1.png',
    comicAlt: 'Dr. Eule begrüßt Anna, Jonas und Mira bei PIP.',
  },
  {
    kind: 'comic' as const,
    id: 'comic-2',
    label: '2',
    kicker: 'Comic · Schritt 2 von 6',
    title: 'Szene ansehen',
    comicImage: '/docs/pip-comic-folgen/folge-2.png',
    comicAlt: 'Die drei Pips sehen sich zuerst die Szene aufmerksam an.',
  },
  {
    kind: 'comic' as const,
    id: 'comic-3',
    label: '3',
    kicker: 'Comic · Schritt 3 von 6',
    title: 'Antwort wählen',
    comicImage: '/docs/pip-comic-folgen/folge-3.png',
    comicAlt: 'Die Pips überlegen und wählen eine Antwort.',
  },
  {
    kind: 'comic' as const,
    id: 'comic-4',
    label: '4',
    kicker: 'Comic · Schritt 4 von 6',
    title: 'Nachdenken',
    comicImage: '/docs/pip-comic-folgen/folge-4.png',
    comicAlt: 'Dr. Eule erklärt die Reflexion und die Wissensfedern.',
  },
  {
    kind: 'comic' as const,
    id: 'comic-5',
    label: '5',
    kicker: 'Comic · Schritt 5 von 6',
    title: 'Wissen sammeln',
    comicImage: '/docs/pip-comic-folgen/folge-5.png',
    comicAlt: 'Die Pips legen ihre Wissensfedern in das Wissensnest.',
  },
  {
    kind: 'comic' as const,
    id: 'comic-6',
    label: '6',
    kicker: 'Comic · Schritt 6 von 6',
    title: 'Dein Nest wächst',
    comicImage: '/docs/pip-comic-folgen/folge-6.png',
    comicAlt: 'Dr. Eule, die Pips und das gefüllte Wissensnest.',
  },
  {
    kind: 'read' as const,
    id: 'app',
    label: 'Die App',
    kicker: 'Safety first',
    title: 'So funktioniert PIP',
    body: 'Du siehst Szenen, triffst eine Wahl und gehst weiter. Dr. Jordy hält den Stand. Von ihrem Kreis startet die Flugroute — der Weg durch den Fall Frau Wittwer.',
  },
  {
    kind: 'read' as const,
    id: 'knoepfe',
    label: 'Knöpfe',
    kicker: 'Gerät',
    title: 'Die Knöpfe',
    items: [
      { n: 'H', label: 'Home', text: 'Zurück zur Startseite.' },
      { n: 'Fw', label: 'Vorwärts', text: 'Nächster Schritt, gleich wie «Weiter».' },
      { n: '◄', label: 'Kreuz links', text: 'Zurück.' },
      { n: '►', label: 'Kreuz rechts', text: 'Vorwärts.' },
      { n: '·', label: 'KURS', text: 'Kursinfo.' },
      { n: '·', label: 'KARTE', text: 'Weg zum Careum.' },
      { n: '·', label: 'SOS', text: 'Hilfe, wenn es eng wird.' },
    ],
  },
] as const;

export const anleitung = {
  title: 'Anleitung',
} as const;

export const PIP_ANLEITUNG_EVENT = 'pip-anleitung-open';

export function openAnleitung() {
  window.dispatchEvent(new Event(PIP_ANLEITUNG_EVENT));
}
