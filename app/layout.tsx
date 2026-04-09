import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: 'CScore - AI-Powered Carbon Credit Quality Scoring',
  description: 'Upload carbon credit PDD documents and get AI-powered quality scores with risk flags in 60 seconds',
  keywords: ['carbon credits', 'sustainability', 'AI scoring', 'carbon markets', 'climate action'],
  authors: [{ name: 'CScore Team' }],
  openGraph: {
    title: 'CScore - AI-Powered Carbon Credit Quality Scoring',
    description: 'Upload carbon credit PDD documents and get AI-powered quality scores with risk flags in 60 seconds',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CScore - AI-Powered Carbon Credit Quality Scoring',
    description: 'Upload carbon credit PDD documents and get AI-powered quality scores with risk flags in 60 seconds',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
