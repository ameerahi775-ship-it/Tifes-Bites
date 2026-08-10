import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { ChatWidget } from '@/components/chat-widget'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tifes Bites — Sweetness in Every Bite',
  description:
    'Premium homemade snacks and catering. Freshly made chin chin, pastries, small chops, desserts, and catering services crafted with love and quality ingredients.',
  keywords: [
    'Tifes Bites',
    'chin chin',
    'small chops',
    'catering',
    'homemade snacks',
    'premium pastries',
    'desserts',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Tifes Bites — Sweetness in Every Bite',
    description:
      'Premium homemade snacks and catering crafted with love, quality ingredients, and unforgettable taste.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff9fc' },
    { media: '(prefers-color-scheme: dark)', color: '#120a10' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-background font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <ChatWidget />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
