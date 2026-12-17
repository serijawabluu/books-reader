import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pustaka · PDF Book Reader',
  description: 'Baca PDF lokal dengan bookmark, highlight, dan catatan. Semua data tersimpan di browser.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Dijalankan sebelum hydration supaya tema tidak berkedip.
const themeScript = `try{var t=localStorage.getItem('reader.theme');if(t!=='light'&&t!=='dark'&&t!=='sepia'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
