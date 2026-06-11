import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard/ProductCard'
import styles from './ProductListingPage.module.scss'

const CATEGORIES = ['all', "men's clothing", "women's clothing", 'electronics', 'jewelery']

export default function ProductListingPage() {
  const { products, loading, error } = useProducts()
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter(p => p.category === activeCategory)

  return (
    <main className="page-wrapper">
      <div className="container">
        <header className={styles.pageHeader}>
          <h1 className={styles.headline}>
            <span>New</span> Arrivals
          </h1>
          <p className={styles.sub}>Curated picks across electronics, fashion &amp; accessories</p>
        </header>

        {/* Category filter bar */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter by category">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {formatCategory(cat)}
            </button>
          ))}
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner" />
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Failed to load products: {error}</p>
            <p>Please check your connection and try again.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className={styles.resultCount}>
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            </p>
            <div className={styles.grid}>
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

function formatCategory(cat) {
  if (cat === 'all') return 'All'
  return cat.replace(/\b\w/g, l => l.toUpperCase())
}
