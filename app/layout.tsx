import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://yabalaban.github.io'),
  title: { default: 'Hypomnemata', template: '%s — Hypomnemata' },
  description: 'Things read, heard, thought, and worth remembering.',
  authors: [{ name: 'Alexander Balaban' }],
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/sun.svg', type: 'image/svg+xml', sizes: 'any' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Hypomnemata',
    description: 'Things read, heard, thought, and worth remembering.',
    url: '/',
    type: 'website',
    images: [{ url: '/journal.png', width: 1200, height: 630, alt: 'Hypomnemata by Alexander Balaban' }],
  },
  twitter: { card: 'summary_large_image', images: ['/journal.png'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Person', name: 'Alexander Balaban',
          sameAs: ['https://www.linkedin.com/in/yabalaban/', 'https://x.com/yabalaban'],
        }) }} />
        <script dangerouslySetInnerHTML={{ __html: `try {
          if (localStorage.theme === 'dark' || (!localStorage.theme && matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark')
          }
        } catch {}` }} />
      </head>
      <body>
        <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="definitions">
          <symbol id="external" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11"/></symbol>
          <symbol id="moon" viewBox="0 0 24 24"><path d="M21 13A9.5 9.5 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z"/></symbol>
          <symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></symbol>
          <symbol id="arrow" viewBox="0 0 24 24"><path d="M2 12h20M14 4l8 8-8 8"/></symbol>
          <symbol id="bookmark" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/></symbol>
          <symbol id="quill" viewBox="0 0 24 24"><path d="M2 22 15 9M5 19l1-7 8-8a4.25 4.25 0 0 1 6 6l-3 3h-4l2 2-3 3Z"/></symbol>
        </svg>
        <div className="wrap">
          {children}
          <div className="end-mark" aria-hidden="true">
            <svg viewBox="0 0 120 48">
              <circle cx="60" cy="16" r="9" fill="#ee6937" stroke="none"/>
              <path d="M21 11q3-1 5 1 1-3 5-3m1 7q2-1 4 0 1-2 3-2" strokeWidth="1.25"/>
              <path d="M3 27h23l4-.7 5 .7h16m18 0h20l6-.8 6 .8h16
                       M14 30h8m4 .2h15m2.5-.3H55m11 0h8m7 .4h12m5-.4h9
                       M24 33.6h6m3-1h5m4 1h9m21-.7h11m4 1h8
                       M36 36h7m4 1h6m11-.8h10m5 .5h5M48 40h5m13 0h4"/>
              <path d="M54 27h12m-9 3h6m-8 3h11m-7 3h3m-6 3h7m-4 3h2" stroke="#ee6937" strokeWidth="1.3"/>
            </svg>
          </div>
          <footer>© {new Date().getFullYear()} Alexander Balaban</footer>
        </div>
      </body>
    </html>
  )
}
