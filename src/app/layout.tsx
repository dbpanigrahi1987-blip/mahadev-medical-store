import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import '@/styles/globals.css'
import ClientProviders from '@/components/ClientProviders'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mahadev Medical Store - Trusted Pharmacy in Boisar',
  description: 'Genuine medicines, fast delivery & expert pharmacist support in Boisar. Shop online now.',
  keywords: 'pharmacy, medical store, medicines, Boisar, healthcare',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900">
        <ClientProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  )
}
