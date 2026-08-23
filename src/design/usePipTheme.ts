import { useContext } from 'react';
import { PipThemeContext } from './PipThemeContext';

export function usePipTheme() {
  const ctx = useContext(PipThemeContext);
  if (!ctx) throw new Error('usePipTheme must be used within PipThemeProvider');
  return ctx;
}

export { ALL_THEMES, DEFAULT_THEME, PIP_THEME_KEY, THEME_LABELS, type PipTheme } from './pipThemes';
