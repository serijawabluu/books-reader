'use client';

import { useCallback, useEffect, useState } from 'react';
import type { SidebarTab, ViewMode, ZoomMode } from '@/types';

export interface ReaderPrefs {
  mode: ViewMode;
  zoomMode: ZoomMode;
  zoom: number;
  sidebarOpen: boolean;
  sidebarTab: SidebarTab;
}

const KEY = 'reader.prefs.v1';

function load(): ReaderPrefs {
  const defaults: ReaderPrefs = {
    mode: 'continuous',
    zoomMode: 'width',
    zoom: 1,
    sidebarOpen: window.innerWidth >= 768,
    sidebarTab: 'pages',
  };
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<ReaderPrefs>) } : defaults;
  } catch {
    return defaults;
  }
}

/** Hanya dipakai di komponen client-only (reader dimuat dengan ssr: false). */
export function useReaderPrefs(): [ReaderPrefs, (patch: Partial<ReaderPrefs>) => void] {
  const [prefs, setPrefs] = useState<ReaderPrefs>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      /* abaikan */
    }
  }, [prefs]);

  const update = useCallback((patch: Partial<ReaderPrefs>) => setPrefs((p) => ({ ...p, ...patch })), []);
  return [prefs, update];
}
