'use client'
import { useRouter } from 'next/navigation'

export default function GoButton({ to = '/' }) {
  const router = useRouter()
  return (
    <button onClick={() => router.push(to)} style={{ padding: '8px 12px' }}>
      Go
    </button>
  )
}
