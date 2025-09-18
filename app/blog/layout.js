export default function BlogLayout({ children }) {
  return (
    <div>
      <h2>Blog</h2>
      <div style={{ backgroundColor: '#9f5353ff', padding: '10px', }}>{children}</div>
    </div>
  )
}
