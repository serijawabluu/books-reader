'use client';

import { useEffect, useRef, useState } from 'react';

const KEY = 'reader.speed.v1';
const DEFAULT_SEC_PER_PAGE = 75;

interface Stored {
  sec: number;
  samples: number;
}

function load(): Stored {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Stored;
  } catch {
    /* abaikan */
  }
  return { sec: DEFAULT_SEC_PER_PAGE, samples: 0 };
}

/**
 * Belajar kecepatan baca dari pergantian halaman.
 * Hanya sampel yang masuk akal yang dihitung: maju 1-2 halaman, diam 4 dtk sampai 10 mnt.
 */
export function useReadingSpeed(page: number, total: number) {
  const [stored, setStored] = useState<Stored>(load);
  const last = useRef({ page, t: Date.now() });

  useEffect(() => {
    const reset = () => {
      if (!document.hidden) last.current.t = Date.now();
    };
    document.addEventListener('visibilitychange', reset);
    return () => document.removeEventListener('visibilitychange', reset);
  }, []);

  useEffect(() => {
    const now = Date.now();
    const dt = (now - last.current.t) / 1000;
    const delta = page - last.current.page;
    last.current = { page, t: now };
    if (delta < 1 || delta > 2 || dt < 4 || dt > 600) return;

    setStored((prev) => {
      const sample = dt / delta;
      const weight = prev.samples < 5 ? 0.4 : 0.15;
      const next = { sec: prev.sec * (1 - weight) + sample * weight, samples: prev.samples + 1 };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* abaikan */
      }
      return next;
    });
  }, [page]);

  const minutesLeft = (Math.max(total - page, 0) * stored.sec) / 60;
  return { minutesLeft, secPerPage: stored.sec };
}
