import { createContext } from 'react';
import type { PipTheme } from './pipThemes';

export interface PipThemeContextValue {
  theme: PipTheme;
  setTheme: (theme: PipTheme) => void;
  styleLabEnabled: boolean;
}

export const PipThemeContext = createContext<PipThemeContextValue | null>(null);
