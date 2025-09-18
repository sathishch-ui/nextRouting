export default async function DocsPage({ params }) {
  const slug = await params?.slug
  return (
    <div>
      <h3>Docs</h3>
      {(!slug || slug.length === 0) ? (
        <p>Docs root — show table of contents.</p>
      ) : (
        <p>Requested path: /docs/{slug.join('/')}</p>
      )}
    </div>
  )
}
