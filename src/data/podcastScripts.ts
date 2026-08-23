import type { PodcastEpisode } from '@/types';
import diagnose from './podcastScripts/podcast-01-diagnose.json';
import erstkonsultation from './podcastScripts/podcast-00-erstkonsultation.json';
import angehoerige from './podcastScripts/podcast-02-angehoerige.json';
import palliativ from './podcastScripts/podcast-03-palliativ.json';
import transfer from './podcastScripts/podcast-04-transfer.json';
import dreiKaestchen from './podcastScripts/podcast-05-drei-kaestchen.json';

export const SPEAKER_LABELS: Record<string, string> = {
  EULE: 'Professor Eule',
  MIA: 'Mia',
  JONAS: 'Jonas',
  LEA: 'Lea',
  OBER_UHU: 'Ober-Uhu',
  PIP_BIO: 'Pip Bio',
  PIP_PSY: 'Pip Psy',
  PIP_SOZ: 'Pip Soz',
  EULE_COHOST: 'Eule',
};

export interface PodcastScriptSegment {
  speaker: string;
  text: string;
}

export interface PodcastScript {
  id: string;
  title: string;
  speakers: Record<string, string>;
  segments: PodcastScriptSegment[];
}

export const podcastScripts: Record<string, PodcastScript> = {
  [erstkonsultation.id]: erstkonsultation as PodcastScript,
  [diagnose.id]: diagnose as PodcastScript,
  [angehoerige.id]: angehoerige as PodcastScript,
  [palliativ.id]: palliativ as PodcastScript,
  [transfer.id]: transfer as PodcastScript,
  [dreiKaestchen.id]: dreiKaestchen as PodcastScript,
};

export function transcriptLines(episode: Pick<PodcastEpisode, 'id'>): PodcastScriptSegment[] {
  return podcastScripts[episode.id]?.segments ?? [];
}

export function spokenText(text: string): string {
  return text
    .replace(/\[[^\]]+\]/g, '')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
