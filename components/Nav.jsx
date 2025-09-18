'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/docs/test">Docs (optional catch-all)</Link>
      <Link href="/products/electronics/phones">Products (catch-all)</Link>
    </nav>
  )
}
