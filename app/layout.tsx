import type { Metadata } from 'next'
import { Geist, Geist_Mono, Outfit } from 'next/font/google'
import { AuthProvider } from '@/lib/AuthContext'
import { PaperProvider } from '@/lib/PaperContext'
import { Toaster } from 'sonner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"], weight: ["100", "300", "400", "600", "900"] });

export const metadata: Metadata = {
  title: 'Questify AI - Smart Question Paper Generator',
  description: 'Generate question papers effortlessly with Questify AI. Customize settings and get instant results.',
  generator: 'Questify AI',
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
      <body className={`${outfit.className} antialiased`}>
        <Toaster richColors position="top-right" />
        <AuthProvider>
          <PaperProvider>
            {children}
          </PaperProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
