'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CategoryModal({ category, children }: { category: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const openAndNavigate = (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(true)
  }

  const goToCategory = () => {
    setOpen(false)
    router.push(`/products?category=${encodeURIComponent(category)}`)
  }

  return (
    <>
      <div onClick={openAndNavigate}>
        {children}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-lg max-w-md">
            <h3 className="font-bold">Browsing {category}</h3>
            <p className="text-sm text-neutral-600">Showing best options for {category}.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={goToCategory} className="px-4 py-2 bg-primary-600 text-white rounded">Continue</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
