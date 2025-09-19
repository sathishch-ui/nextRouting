# Next.js Routing Concepts — Mini Project (App Router)

This project demonstrates **Next.js routing concepts** using the **App Router** (`app/` directory).  
It covers:

✅ **File-based Routing**  
✅ **Nested Routes**  
✅ **Dynamic Routes** (`[slug]`)  
✅ **Catch-All Routes** (`[...path]`)  
✅ **Optional Catch-All Routes** (`[[...slug]]`)  
✅ **Linking Between Pages** (`next/link`)  
✅ **Programmatic Navigation** (`useRouter.push`)  

Perfect for learning and understanding how Next.js handles routing from scratch to deployment.

---

## 📂 Project Structure

nextjs-routing-example/
├─ package.json
├─ next.config.js
├─ app/
│ ├─ layout.js
│ ├─ page.js # Home
│ ├─ about/page.js # /about
│ ├─ blog/
│ │ ├─ layout.js # Blog layout (nested)
│ │ ├─ page.js # /blog
│ │ └─ [slug]/page.js # /blog/:slug (dynamic)
│ ├─ docs/
│ │ └─ [[...slug]]/page.js # /docs, /docs/a/b/c (optional catch-all)
│ ├─ products/
│ │ └─ [...path]/page.js # /products/* (catch-all)
├─ components/
│ ├─ Nav.jsx # Navigation bar (links between pages)
│ └─ GoButton.jsx # Programmatic navigation button
└─ public/
└─ favicon.ico


---

## 🚀 Getting Started

### 1️⃣ Install Dependencies

```bash
npm install

npm run dev
