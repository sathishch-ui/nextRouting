export default async function BlogPostPage({ params }) {
  const { slug } = await params; // ✅ Must await params in App Router

  return (
    <div>
      <h1>Blog Post: {slug}</h1>
      <p>This page uses a dynamic route parameter from the URL.</p>
    </div>
  );
}

