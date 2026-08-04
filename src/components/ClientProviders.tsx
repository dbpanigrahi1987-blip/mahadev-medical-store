'use client'

import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import WelcomeBanner from '@/components/ui/WelcomeBanner'

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker
        .register('/sw.js')
        .catch(() => {
          // Registration failed
        })
    }
  }, [])

  return (
    <>
      <Toaster position="top-right" />
      <WelcomeBanner />
      {children}
    </>
  )
}
