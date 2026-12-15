'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ThemeName } from '@/types';

export const THEME_KEY = 'reader.theme';

export function useTheme(): [ThemeName, (t: ThemeName) => void] {
  const [theme, setThemeState] = useState<ThemeName>('light');

  useEffect(() => {
    const t = document.documentElement.dataset.theme as ThemeName | undefined;
    if (t) setThemeState(t);
  }, []);

  const setTheme = useCallback((t: ThemeName) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {
      /* storage penuh atau diblokir */
    }
    setThemeState(t);
  }, []);

  return [theme, setTheme];
}
