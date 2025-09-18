import GoButton from "../components/GoButton";

export default function HomePage() {
  return (
    <section>
      <h1>Next.js Routing Concepts — Home</h1>
      <p>Explore file-based routing, nested routes, dynamic routes, and catch-all routes.</p>
      <GoButton to="/about" />
    </section>
  )
}
