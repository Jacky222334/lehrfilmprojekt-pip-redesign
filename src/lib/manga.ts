import { loadJourney } from '@/lib/journey';
import { loadNest, nestCounts, type NestItem } from '@/lib/nest';
import { loadSession } from '@/lib/session';
import { NEST_PODCASTS } from '@/data/feathers';

export interface MangaStory {
  name: string;
  email: string;
  dateLabel: string;
  serial: string;
  pathLine: string;
  feathers: NestItem[];
  own: NestItem[];
  eggs: NestItem[];
  counts: ReturnType<typeof nestCounts>;
}

const SERIAL_KEY = 'pip-manga-serial-v1';

function serialFor(name: string): string {
  const key = `${SERIAL_KEY}:${name.trim().toLowerCase()}`;
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
  } catch {
    /* privat */
  }
  const raw = `${name}|${Date.now()}`;
  let n = 0;
  for (let i = 0; i < raw.length; i += 1) n = (n * 33 + raw.charCodeAt(i)) % 1_000_000;
  const serial = `PIP-${String(n).padStart(6, '0')}`;
  try {
    localStorage.setItem(key, serial);
  } catch {
    /* voll */
  }
  return serial;
}

export function buildMangaStory(): MangaStory {
  const session = loadSession();
  const journey = loadJourney();
  const nest = loadNest();
  const visited = new Set(journey.visitedNodeIds);
  const hard = visited.has('diagnose_unsensibel') || visited.has('sterbebett_unempathisch');
  const name = session?.displayName || 'PIP-Lernende';
  return {
    name,
    email: session?.email ?? '',
    dateLabel: new Date().toLocaleDateString('de-CH', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    serial: serialFor(name),
    pathLine: hard
      ? 'Du bist auch den schwierigen Weg gegangen — und hast trotzdem reflektiert.'
      : 'Du bist nah bei der Patientin und den Angehörigen geblieben.',
    feathers: nest.items.filter((item) => item.kind === 'feather'),
    own: nest.items.filter((item) => item.kind === 'own'),
    eggs: nest.items.filter((item) => item.kind === 'egg'),
    counts: nestCounts(nest),
  };
}

const PANEL_OWL = [
  '/ui/eule/think.png',
  '/ui/eule/wave.png',
  '/ui/eule/welcome.png',
  '/ui/eule/celebrate.png',
] as const;

const PANEL_TITLE: Record<(typeof NEST_PODCASTS)[number]['nodeId'], string> = {
  debrief_erstkonsultation: 'Erstkonsultation',
  debrief_diagnose: 'Diagnose',
  debrief_angehoerige: 'Angehörige',
  debrief_palliativ: 'Palliativ',
  debrief_transfer: 'Transfer',
};

export function mangaPanels(story: MangaStory) {
  return NEST_PODCASTS.map((pod, index) => {
    const feather = story.feathers.find((item) => item.sourceNodeId === pod.nodeId);
    return {
      title: PANEL_TITLE[pod.nodeId],
      owl: PANEL_OWL[index % PANEL_OWL.length],
      text: feather?.text ?? 'Noch keine Feder aus diesem Abschnitt.',
      color: feather?.color ?? 'blue',
    };
  });
}

export async function waitForArt(root: HTMLElement): Promise<void> {
  if (document.fonts?.ready) await document.fonts.ready;
  const imgs = Array.from(root.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      });
    }),
  );
}

export async function renderMangaPng(root: HTMLElement): Promise<Blob> {
  const { default: html2canvas } = await import('html2canvas');
  await waitForArt(root);
  const canvas = await html2canvas(root, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#f3e6c9',
    logging: false,
  });
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png');
  });
  if (!blob) throw new Error('Die Grafik konnte nicht gezeichnet werden.');
  return blob;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function mangaFilename(story: MangaStory): string {
  const safe = story.name.replace(/[^\wÄÖÜäöüß-]+/g, '_').replace(/^_|_$/g, '');
  return `PIP-Kommunikations-Manga_${safe || 'Urkunde'}_${story.serial}.png`;
}

export function openMailDraft(story: MangaStory, to?: string): void {
  const { subject, body } = mailDraft(story);
  const addr = (to ?? story.email).trim();
  const href = `mailto:${addr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

export async function shareMangaFile(blob: Blob, story: MangaStory): Promise<boolean> {
  const file = new File([blob], mangaFilename(story), { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  if (!nav.canShare?.({ files: [file] })) return false;
  try {
    await navigator.share({
      files: [file],
      title: `PIP Kommunikations-Manga · ${story.name}`,
      text: mailDraft(story).body,
    });
    return true;
  } catch (error) {
    if ((error as { name?: string }).name === 'AbortError') return true;
    return false;
  }
}

export function mailDraft(story: MangaStory): { subject: string; body: string } {
  const first = story.own[0]?.text || story.feathers[0]?.text || 'Wahrnehmen. Warten. Nachfragen.';
  return {
    subject: `PIP Kommunikations-Manga · ${story.name}`,
    body: [
      `Guten Tag`,
      ``,
      `anbei — bzw. im Download — die persönliche Kommunikations-Urkunde aus PIP.`,
      ``,
      `Fall: Frau Wittwer`,
      `Nummer: ${story.serial}`,
      `Datum: ${story.dateLabel}`,
      ``,
      `${story.pathLine}`,
      ``,
      `Ein Satz aus dem Nest:`,
      `«${first}»`,
      ``,
      `PIP · Patient Interaction Practice`,
      `Universitätsspital Zürich · Universität Zürich`,
      `Proof of Concept — keine Prüfungsnote.`,
    ].join('\n'),
  };
}
