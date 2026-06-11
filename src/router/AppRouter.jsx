import { Routes, Route } from 'react-router-dom'
import ProductListingPage from '../pages/ProductListingPage'
import ProductDetailPage from '../pages/ProductDetailPage'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<ProductListingPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function NotFound() {
  return (
    <main className="page-wrapper">
      <div className="container error-state">
        <p style={{ fontSize: '4rem' }}>404</p>
        <p>Page not found.</p>
        <a href="/" style={{ color: 'var(--accent, #c0714f)', textDecoration: 'underline' }}>
          Go home
        </a>
      </div>
    </main>
  )
}
