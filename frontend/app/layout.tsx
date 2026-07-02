import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-sans', subsets: ['latin'] })
const syne = Syne({ variable: '--font-display', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Invex - Invoice Financing on Stellar',
  description: 'Tokenize unpaid invoices and get funded in minutes. Your invoices. Instant capital.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#00c896',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} bg-[#0a0f1e]`}>
      <body className="font-sans text-[#f0f4ff] antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
