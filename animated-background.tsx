import type { Metadata } from 'next'
import { Syne, Outfit, DM_Mono } from 'next/font/google'
import { AnimatedBackground } from '@/components/shared/animated-background'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600'],
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'VoiceMind — AI Voice Wellness Platform',
  description: 'AI-powered voice biomarker analysis for emotional and neurological wellness tracking. Clinical-grade insights from your voice.',
  icons: {
    icon: [
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className="bg-background"
      style={
        {
          '--font-display': 'var(--font-syne)',
          '--font-sans':    'var(--font-outfit)',
          '--font-mono':    'var(--font-dm-mono)',
        } as React.CSSProperties
      }
    >
      <body
        className={`${syne.variable} ${outfit.variable} ${dmMono.variable} antialiased font-sans`}
      >
        <AnimatedBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
