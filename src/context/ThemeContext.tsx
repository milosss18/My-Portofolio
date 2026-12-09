import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { softTransition } from '../utils/softTransition';
import { readStorage, writeStorage } from '../utils/storage';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Script di index.html sudah memasang data-theme sebelum React jalan; nilai itu dipakai sebagai awal. */
function initialTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return readStorage(STORAGE_KEY) === 'light' ? 'light' : 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Warna lama memudar silang ke warna baru; atribut dipasang di dalam transisi
  // supaya potret "sesudah" sudah memakai tema baru.
  const setTheme = useCallback((next: Theme) => {
    writeStorage(STORAGE_KEY, next);
    softTransition(() => {
      setThemeState(next);
      document.documentElement.setAttribute('data-theme', next);
    });
  }, []);

  const toggleTheme = useCallback(() => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
