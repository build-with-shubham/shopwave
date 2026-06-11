import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const { totalCount, setDrawerOpen } = useCart()

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          Shopwave
        </Link>

        <button
          className={styles.cartBtn}
          onClick={() => setDrawerOpen(true)}
          aria-label={`Cart, ${totalCount} items`}
        >
          <CartIcon />
          {totalCount > 0 && (
            <span className={styles.badge} aria-hidden="true">
              {totalCount > 99 ? '99+' : totalCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
