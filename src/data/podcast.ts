import type { PodcastEpisode } from '@/types';

export const PODCAST_SERIES = 'Sprechen, bevor es ernst wird';
const PODCAST_ASSET_VERSION = '20260823';
const podcastSrc = (file: string) => `/podcast/${file}?v=${PODCAST_ASSET_VERSION}`;

/** Audio unter public/podcast/ (für Deploy echte Dateien, kein Symlink). Texte: LEHRFILM_PROJELT.pdf §2.10 und §15. */
export const podcastEpisodes: PodcastEpisode[] = [
  {
    id: 'podcast-00-erstkonsultation',
    series: PODCAST_SERIES,
    title: 'Hat sie zuerst erzählen dürfen?',
    duration: '2:22 Min.',
    audioSrc: podcastSrc('podcast-00-erstkonsultation.mp3'),
    description:
      'Professor Eule mit Mia, Jonas und Lea nach der Erstkonsultation: Knoten und Angst in einem Satz — und warum die Anamnese eine Atmung später kommen kann.',
  },
  {
    id: 'podcast-01-diagnose',
    series: PODCAST_SERIES,
    title: 'Eine schlechte Nachricht gut überbringen?',
    duration: '2:33 Min.',
    audioSrc: podcastSrc('podcast-01-diagnose.mp3'),
    description:
      'Professor Eule mit Mia, Jonas und Lea nach der Diagnoseszene: Information, Emotion, Aufnahmefähigkeit — und die echte Pause.',
  },
  {
    id: 'podcast-02-angehoerige',
    series: PODCAST_SERIES,
    title: 'Was braucht mein Gegenüber gerade?',
    duration: '2:30 Min.',
    audioSrc: podcastSrc('podcast-02-angehoerige.mp3'),
    description:
      'Nach dem Angehörigengespräch: welche Information jetzt gebraucht wird — und warum «Haben Sie Fragen?» oft zu früh kommt.',
  },
  {
    id: 'podcast-03-palliativ',
    series: PODCAST_SERIES,
    title: 'Manchmal kann man es nicht reparieren',
    duration: '2:12 Min.',
    audioSrc: podcastSrc('podcast-03-palliativ.mp3'),
    description:
      'Am Sterbebett: Validierung statt Scheinverstehen, bleiben statt reparieren — und warum Empathie die Behandlung nicht ersetzt.',
  },
  {
    id: 'podcast-04-transfer',
    series: PODCAST_SERIES,
    title: 'Was nehmen wir aus Frau Wittwer mit?',
    duration: '2:33 Min.',
    audioSrc: podcastSrc('podcast-04-transfer.mp3'),
    description:
      'Rückblick auf den ganzen Fall: Absicht ist nicht Wirkung. Ein konkreter Satz statt «ich wäre empathischer».',
  },
  {
    id: 'podcast-05-drei-kaestchen',
    series: PODCAST_SERIES,
    title: 'Drei Kästchen sind noch kein Modell',
    duration: '5:53 Min.',
    audioSrc: podcastSrc('podcast-05-drei-kaestchen.mp3'),
    coverSrc: '/ui/podcast/podcast-05-koenigspinguin.png',
    coverAlt: 'Königspinguin als Klinikdirektor vor dem Universitätsspital Zürich',
    description:
      'Sonderpodcast der PSY: Ober-Uhu, Eule und die drei Pips diskutieren 50 Jahre biopsychosoziale Medizin und die Roadmap zu einem kausal prüfbaren Modell.',
  },
  {
    id: 'folge-01',
    series: PODCAST_SERIES,
    title: 'Krankheit ist mehr als Diagnose',
    duration: 'ca. 16 Min.',
    audioSrc: podcastSrc('folge-01.mp3'),
    description:
      'Mara, Leo und Dr. Keller: disease, illness, sickness — und warum ein unauffälliger Befund das Erleben nicht aufhebt.',
  },
  {
    id: 'zufilm01',
    series: PODCAST_SERIES,
    title: 'Was hören wir eigentlich?',
    duration: '6:30 Min.',
    audioSrc: podcastSrc('zufilm01-was-hoeren-wir.mp3'),
    description:
      'Professor Eule mit Mia, Jonas und Lea nach dem Diagnosefilm: Cues, Stille, Hoffnung zur Unzeit — und warum SPIKES das Zuhören nicht ersetzt.',
  },
];
