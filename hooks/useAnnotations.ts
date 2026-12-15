'use client';

import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, uid } from '@/lib/db';
import type { Bookmark, Highlight, HighlightColor, NormRect } from '@/types';

const NO_BOOKMARKS: Bookmark[] = [];
const NO_HIGHLIGHTS: Highlight[] = [];

export interface HighlightDraftInput {
  page: number;
  text: string;
  rects: NormRect[];
  color: HighlightColor;
  note?: string;
}

export function useAnnotations(bookId: string) {
  const bookmarks =
    useLiveQuery(() => db.bookmarks.where('bookId').equals(bookId).sortBy('page'), [bookId]) ?? NO_BOOKMARKS;
  const highlights =
    useLiveQuery(() => db.highlights.where('bookId').equals(bookId).toArray(), [bookId]) ?? NO_HIGHLIGHTS;

  const actions = useMemo(
    () => ({
      addBookmark: (page: number, label: string) =>
        db.bookmarks.add({ id: uid(), bookId, page, label, createdAt: Date.now() }),
      renameBookmark: (id: string, label: string) => db.bookmarks.update(id, { label }),
      deleteBookmark: (id: string) => db.bookmarks.delete(id),

      addHighlight: async (input: HighlightDraftInput): Promise<string> => {
        const now = Date.now();
        const id = uid();
        await db.highlights.add({
          id,
          bookId,
          page: input.page,
          color: input.color,
          text: input.text,
          note: input.note ?? '',
          rects: input.rects,
          createdAt: now,
          updatedAt: now,
        });
        return id;
      },
      updateHighlight: (id: string, patch: Partial<Pick<Highlight, 'color' | 'note'>>) =>
        db.highlights.update(id, { ...patch, updatedAt: Date.now() }),
      deleteHighlight: (id: string) => db.highlights.delete(id),
    }),
    [bookId],
  );

  return { bookmarks, highlights, ...actions };
}
