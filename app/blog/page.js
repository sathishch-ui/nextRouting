import Link from 'next/link'

const posts = [
  { slug: 'hello-world', title: 'Hello World' },
  { slug: 'routing-deep-dive', title: 'Routing Deep Dive' }
]

export default function BlogIndex() {
  return (
    <div>
      <h3>All posts</h3>
      <ul>
        {posts.map(p => (
          <li key={p.slug} style={{ color:'white', marginBottom: '12px' }}>
            <Link style={{ color:'white', marginBottom: '12px' }} href={`/blog/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
