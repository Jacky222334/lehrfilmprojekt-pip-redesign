export type PipTheme = 'retro' | 'clinical' | 'pixel';

export const PIP_THEME_KEY = 'pip-ui-theme-v1';
export const DEFAULT_THEME: PipTheme = 'clinical';

export const ALL_THEMES: PipTheme[] = ['retro', 'clinical', 'pixel'];

export const THEME_LABELS: Record<PipTheme, string> = {
  retro: 'A · Retro',
  clinical: 'B · Clinical',
  pixel: 'C · Pixel',
};

export function isPipTheme(value: string | null | undefined): value is PipTheme {
  return value === 'retro' || value === 'clinical' || value === 'pixel';
}
