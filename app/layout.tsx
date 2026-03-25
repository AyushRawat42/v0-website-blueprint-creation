import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Inkami Global Services | BPO, IT Solutions & Digital Marketing',
  description: 'Premium BPO, IT services, and digital marketing solutions powered by intellectual property-driven innovation. Enterprise-grade customer service, tech support, and marketing for global businesses.',
  generator: 'v0.app',
  keywords: 'BPO services, IT solutions, digital marketing, call center, customer service outsourcing, inbound outbound calling',
  openGraph: {
    title: 'Inkami Global Services | Enterprise BPO & IT Solutions',
    description: 'IP-driven premium BPO, IT, and digital marketing services for enterprises worldwide.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
