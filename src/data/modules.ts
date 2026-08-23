import type { ModuleDef } from '@/types';

export const modules: ModuleDef[] = [
  {
    id: 'film',
    title: 'Videofall',
    subtitle: 'Fall Wittwer durchklicken',
    hrefPattern: '/film',
    icon: 'film',
  },
  {
    id: 'agent',
    title: 'Kommunikation',
    subtitle: 'Gespräch üben',
    hrefPattern: '/agent',
    icon: 'agent',
  },
  {
    id: 'quiz',
    title: 'Quiz',
    subtitle: 'Wissen prüfen',
    hrefPattern: '/quiz',
    icon: 'quiz',
  },
  {
    id: 'podcast',
    title: 'Podcast',
    subtitle: 'Vertiefen',
    hrefPattern: '/podcast',
    icon: 'podcast',
  },
];
