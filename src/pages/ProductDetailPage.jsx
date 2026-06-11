import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useProduct } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { useAddToCart } from '../hooks/useAddToCart'
import { getVariants, getThumbnails, getSalePrice, stockStatus } from '../data/variants'
import VariantSelector from '../components/VariantSelector/VariantSelector'
import QuantityPicker from '../components/QuantityPicker/QuantityPicker'
import styles from './ProductDetailPage.module.scss'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const { dispatch, setDrawerOpen } = useCart()
  const { addToCart, adding, addError, addSuccess } = useAddToCart(dispatch)
  const [searchParams, setSearchParams] = useSearchParams()

  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  // Derived variant config
  const { colors, sizes, stockMap } = getVariants(product)

  // Sync variant from URL, fallback to defaults
  const colorNameFromUrl = searchParams.get('color')
  const sizeFromUrl = searchParams.get('size')

  const selectedColor =
    colors.find(c => c.name === colorNameFromUrl) ?? colors[0] ?? null
  const selectedSize = sizes.includes(sizeFromUrl) ? sizeFromUrl : sizes[0] ?? null

  function setVariant(color, size) {
    const params = {}
    if (color) params.color = color.name
    if (size) params.size = size
    setSearchParams(params, { replace: true })
  }

  function handleColorChange(color) {
    setVariant(color, selectedSize)
  }

  function handleSizeChange(size) {
    setVariant(selectedColor, size)
  }

  // Once product+variants load, set initial URL params if missing
  useEffect(() => {
    if (!product || colors.length === 0) return
    if (!colorNameFromUrl || !sizeFromUrl) {
      setVariant(colors[0], sizes[0])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product])

  const isSoldOut =
    selectedColor && selectedSize
      ? stockStatus(stockMap, selectedColor.name, selectedSize) === 'sold-out'
      : false

  const thumbnails = getThumbnails(product)
  const salePrice = getSalePrice(product)

  async function handleAddToCart() {
    if (!selectedColor || !selectedSize || isSoldOut) return
    await addToCart(product, { color: selectedColor.name, size: selectedSize }, quantity)
    setDrawerOpen(true)
  }

  if (loading) {
    return (
      <main className="page-wrapper">
        <div className="loading-state"><div className="spinner" /></div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="page-wrapper">
        <div className="container">
          <div className="error-state">
            <p>Product not found.</p>
            <Link to="/" className={styles.backLink}>← Back to all products</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page-wrapper">
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">All Products</Link>
          <span aria-hidden="true"> / </span>
          <span className={styles.breadcrumbCurrent}>{product.title}</span>
        </nav>

        <div className={styles.layout}>
          {/* ── Image column ── */}
          <div className={styles.imageCol}>
            <div className={styles.mainImageWrap}>
              <img
                src={thumbnails[activeImage] ?? product.image}
                alt={product.title}
                className={styles.mainImage}
              />
              {salePrice && <span className={styles.saleBadge}>Sale</span>}
            </div>

            {/* Thumbnails */}
            <div className={styles.thumbnails} role="list">
              {thumbnails.map((src, i) => (
                <button
                  key={i}
                  role="listitem"
                  className={`${styles.thumb} ${activeImage === i ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={activeImage === i}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* ── Info column ── */}
          <div className={styles.infoCol}>
            <p className={styles.brand}>{product.category}</p>
            <h1 className={styles.title}>{product.title}</h1>

            {/* Price */}
            <div className={styles.priceRow}>
              {salePrice ? (
                <>
                  <span className={styles.salePrice}>${salePrice.toFixed(2)}</span>
                  <span className={styles.originalPrice}>${product.price.toFixed(2)}</span>
                  <span className={styles.saleTag}>
                    Save {Math.round((1 - salePrice / product.price) * 100)}%
                  </span>
                </>
              ) : (
                <span className={styles.price}>${product.price.toFixed(2)}</span>
              )}
            </div>

            {/* Rating */}
            <div className={styles.ratingRow}>
              <RatingStars rating={product.rating?.rate ?? 0} />
              <span className={styles.ratingText}>
                {product.rating?.rate?.toFixed(1)} ({product.rating?.count} reviews)
              </span>
            </div>

            <hr className={styles.divider} />

            {/* Variant selector */}
            <VariantSelector
              colors={colors}
              sizes={sizes}
              stockMap={stockMap}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              onColorChange={handleColorChange}
              onSizeChange={handleSizeChange}
            />

            <hr className={styles.divider} />

            {/* Quantity + CTA */}
            <div className={styles.cartRow}>
              <QuantityPicker
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={10}
                disabled={isSoldOut}
              />
              <button
                className={`${styles.addBtn} ${isSoldOut ? styles.addBtnSoldOut : ''} ${adding ? styles.adding : ''} ${addSuccess ? styles.success : ''}`}
                onClick={handleAddToCart}
                disabled={isSoldOut || adding}
                aria-disabled={isSoldOut}
              >
                {isSoldOut
                  ? 'Sold Out'
                  : adding
                  ? 'Adding…'
                  : addSuccess
                  ? '✓ Added to Cart'
                  : 'Add to Cart'}
              </button>
            </div>

            {addError && <p className={styles.addError}>{addError}</p>}

            <hr className={styles.divider} />

            {/* Description */}
            <div className={styles.description}>
              <h2 className={styles.descHeading}>About this item</h2>
              <p>{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function RatingStars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} style={{ color: n <= Math.round(rating) ? '#f0a500' : '#ddd' }}>★</span>
      ))}
    </span>
  )
}
