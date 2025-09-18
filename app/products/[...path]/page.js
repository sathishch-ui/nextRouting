export default function ProductsPage({ params }) {
  const pathSegments = params.path || []
  return (
    <div>
      <h3>Products</h3>
      <p>Path segments: {JSON.stringify(pathSegments)}</p>
      <p>Composed path: /products/{pathSegments.join('/')}</p>
    </div>
  )
}
