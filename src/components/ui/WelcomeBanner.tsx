'use client'

import { useEffect, useState } from 'react'

export default function WelcomeBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      const seen = localStorage.getItem('mahadev_seen_banner')
      if (!seen) {
        setShow(true)
        localStorage.setItem('mahadev_seen_banner', '1')
      }
    } catch (e) {
      // ignore
    }
  }, [])

  if (!show) return null

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white border rounded-lg p-4 shadow-lg max-w-xl">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="font-bold">Welcome to Mahadev Medical Store</h3>
          <p className="text-sm text-neutral-600">Get fast delivery and authentic medicines. Use code WELCOME10 for discounts.</p>
        </div>
        <button onClick={() => setShow(false)} className="text-sm px-3 py-1">Close</button>
      </div>
    </div>
  )
}
