import type { Metadata, Viewport } from 'next'
import { Nunito, JetBrains_Mono } from 'next/font/google'
import { Providers } from './providers'
import { defaultLocale } from '@/lib/locale'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  weight: ['400', '600', '700', '800', '900'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-code',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: 'EveryCoding — 재밌게 배우는 코딩',
  description: '게임하듯 파이썬과 프로그래밍 개념을 배우는 앱',
  generator: 'ME',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0f1117',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={defaultLocale} className={`${nunito.variable} ${jetbrainsMono.variable} bg-background`}>
      <head>
        <link rel="icon" href="/favicon.svg" />
        <link rel="icon" href="/icon-light-32x32.png" sizes="32x32" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/icon-dark-32x32.png" sizes="32x32" media="(prefers-color-scheme: dark)" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <meta name="theme-color" content="#0f1117" />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
        {/* Analytics removed temporarily to avoid module-not-found during local setup */}
      </body>
    </html>
  )
}
