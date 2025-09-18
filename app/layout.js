import Nav from '../components/Nav'

export const metadata = {
  title: 'Next.js Routing Demo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main style={{ backgroundColor: '#fa5d5dff', padding: 20 }}>{children}</main>
      </body>
    </html>
  )
}
