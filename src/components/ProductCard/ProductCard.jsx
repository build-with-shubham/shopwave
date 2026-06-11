import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useAddToCart } from '../../hooks/useAddToCart'
import { getVariants, getSalePrice } from '../../data/variants'
import styles from './ProductCard.module.scss'

export default function ProductCard({ product }) {
  const { dispatch } = useCart()
  const { addToCart, adding, addError, addSuccess } = useAddToCart(dispatch)
  const salePrice = getSalePrice(product)

  async function handleQuickAdd(e) {
    e.preventDefault()
    const { colors, sizes } = getVariants(product)
    const defaultVariant = {
      color: colors[0]?.name ?? 'Default',
      size: sizes[0] ?? 'One Size',
    }
    await addToCart(product, defaultVariant, 1)
  }

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink} tabIndex={-1}>
        <div className={styles.imageWrap}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </div>
      </Link>

      <div className={styles.info}>
        <Link to={`/product/${product.id}`} className={styles.nameLink}>
          <h2 className={styles.name}>{product.title}</h2>
        </Link>

        <div className={styles.priceRow}>
          {salePrice ? (
            <>
              <span className={styles.salePrice}>${salePrice.toFixed(2)}</span>
              <span className={styles.originalPrice}>${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className={styles.price}>${product.price.toFixed(2)}</span>
          )}
        </div>

        <div className={styles.rating}>
          <StarRow rating={product.rating?.rate ?? 0} />
          <span className={styles.ratingCount}>({product.rating?.count ?? 0})</span>
        </div>

        <button
          className={`${styles.addBtn} ${adding ? styles.adding : ''} ${addSuccess ? styles.success : ''}`}
          onClick={handleQuickAdd}
          disabled={adding}
          aria-label={`Add ${product.title} to cart`}
        >
          {adding ? 'Adding…' : addSuccess ? '✓ Added' : 'Quick Add'}
        </button>
        {addError && <p className={styles.addError}>{addError}</p>}
      </div>
    </article>
  )
}

function StarRow({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={`${styles.star} ${n <= Math.round(rating) ? styles.starFilled : ''}`}>
          ★
        </span>
      ))}
    </span>
  )
}
