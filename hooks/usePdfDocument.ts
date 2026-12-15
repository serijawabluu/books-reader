'use client';

import { useEffect, useState } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { db } from '@/lib/db';
import { openPdf } from '@/lib/pdf';

type State =
  | { status: 'loading' }
  | { status: 'ready'; pdf: PDFDocumentProxy }
  | { status: 'error'; error: string };

export function usePdfDocument(bookId: string): State {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    setState({ status: 'loading' });

    (async () => {
      try {
        const rec = await db.files.get(bookId);
        if (!rec) throw new Error('File buku tidak ditemukan di penyimpanan lokal.');
        const opened = await openPdf(rec.blob);
        if (cancelled) {
          opened.dispose();
          return;
        }
        dispose = opened.dispose;
        setState({ status: 'ready', pdf: opened.pdf });
      } catch (e) {
        if (!cancelled) setState({ status: 'error', error: e instanceof Error ? e.message : String(e) });
      }
    })();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [bookId]);

  return state;
}
