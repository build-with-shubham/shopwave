import { useEffect, useRef } from 'react'
import { useCart } from '../../context/CartContext'
import styles from './CartDrawer.module.scss'

export default function CartDrawer() {
  const { items, dispatch, subtotal, drawerOpen, setDrawerOpen } = useCart()
  const drawerRef = useRef(null)

  // Focus trap & close on Escape
  useEffect(() => {
    if (!drawerOpen) return
    const prev = document.activeElement
    drawerRef.current?.focus()

    function handleKey(e) {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      prev?.focus()
    }
  }, [drawerOpen, setDrawerOpen])

  const shipping = subtotal >= 75 ? 0 : 9.99
  const grandTotal = subtotal + shipping

  return (
    <>
      <div
        className={`${styles.overlay} ${drawerOpen ? styles.overlayVisible : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        tabIndex={-1}
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ''}`}
        aria-label="Shopping cart"
        aria-modal="true"
        role="dialog"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart</h2>
          {items.length > 0 && (
            <span className={styles.count}>{items.length} {items.length === 1 ? 'item' : 'items'}</span>
          )}
          <button
            className={styles.closeBtn}
            onClick={() => setDrawerOpen(false)}
            aria-label="Close cart"
          >
            <CloseIcon />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <EmptyBagIcon />
              <p>Your cart is empty</p>
              <button className={styles.continueShopping} onClick={() => setDrawerOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className={styles.itemList}>
              {items.map(item => (
                <CartItem key={item.key} item={item} dispatch={dispatch} />
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className={styles.free}>Free</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <p className={styles.freeShippingNote}>
                Add ${(75 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

function CartItem({ item, dispatch }) {
  return (
    <li className={styles.item}>
      <img src={item.image} alt={item.title} className={styles.itemImg} loading="lazy" />
      <div className={styles.itemInfo}>
        <p className={styles.itemName}>{item.title}</p>
        <p className={styles.itemVariant}>
          {item.variant.color} · {item.variant.size}
        </p>
        <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
        <div className={styles.itemActions}>
          <div className={styles.qtyControls}>
            <button
              aria-label="Decrease quantity"
              onClick={() =>
                item.quantity === 1
                  ? dispatch({ type: 'REMOVE_ITEM', payload: { key: item.key } })
                  : dispatch({ type: 'UPDATE_QTY', payload: { key: item.key, quantity: item.quantity - 1 } })
              }
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() =>
                dispatch({ type: 'UPDATE_QTY', payload: { key: item.key, quantity: item.quantity + 1 } })
              }
            >
              +
            </button>
          </div>
          <button
            className={styles.removeBtn}
            onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { key: item.key } })}
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function EmptyBagIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
