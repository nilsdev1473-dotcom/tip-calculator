import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TipCalc — Smart Bill Splitter',
  description: 'Calculate tips and split bills instantly. Premium mobile-first tip calculator.',
  keywords: ['tip calculator', 'bill splitter', 'restaurant tip'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#F5F5F4',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
