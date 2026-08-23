import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ALL_THEMES, DEFAULT_THEME, isPipTheme, PIP_THEME_KEY, type PipTheme } from './pipThemes';
import { PipThemeContext, type PipThemeContextValue } from './PipThemeContext';

function readThemeFromHash(hash: string): PipTheme | null {
  const idx = hash.indexOf('?');
  if (idx < 0) return null;
  const query = hash.slice(idx + 1);
  const params = new URLSearchParams(query);
  const candidate = params.get('theme');
  return isPipTheme(candidate) ? candidate : null;
}

function getInitialTheme(): PipTheme {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  const fromHash = readThemeFromHash(window.location.hash);
  if (fromHash) return fromHash;
  const stored = localStorage.getItem(PIP_THEME_KEY);
  return isPipTheme(stored) ? stored : DEFAULT_THEME;
}

export function PipThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<PipTheme>(getInitialTheme);
  const styleLabEnabled = import.meta.env.DEV || import.meta.env.VITE_ENABLE_STYLE_LAB === 'true';

  useEffect(() => {
    document.documentElement.setAttribute('data-pip-theme', theme);
    localStorage.setItem(PIP_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const fromHash = readThemeFromHash(window.location.hash);
      if (fromHash) {
        setThemeState(fromHash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const value = useMemo<PipThemeContextValue>(
    () => ({
      theme,
      setTheme: (next: PipTheme) => {
        if (!ALL_THEMES.includes(next)) return;
        setThemeState(next);
      },
      styleLabEnabled,
    }),
    [theme, styleLabEnabled],
  );

  return <PipThemeContext.Provider value={value}>{children}</PipThemeContext.Provider>;
}
