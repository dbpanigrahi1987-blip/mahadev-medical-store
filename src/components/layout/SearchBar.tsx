'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar({ initial = '' }: { initial?: string }) {
  const [q, setQ] = useState(initial)
  const router = useRouter()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const safe = encodeURIComponent(q.trim())
    if (safe.length === 0) return
    router.push(`/products?search=${safe}`)
  }

  return (
    <form onSubmit={onSubmit} className="flex items-center">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search medicines, brands..."
        aria-label="Search"
        className="px-3 py-2 border rounded-l-md w-44 sm:w-64 focus:outline-none"
      />
      <button type="submit" className="px-3 py-2 bg-primary-600 text-white rounded-r-md">
        Search
      </button>
    </form>
  )
}
