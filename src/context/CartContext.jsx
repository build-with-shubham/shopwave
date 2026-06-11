import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'shopwave_cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variant, quantity = 1 } = action.payload
      const key = `${product.id}__${variant.color}__${variant.size}`
      const existing = state.find(i => i.key === key)
      if (existing) {
        return state.map(i =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [
        ...state,
        {
          key,
          productId: product.id,
          title: product.title,
          image: product.image,
          price: product.price,
          variant,
          quantity,
        },
      ]
    }
    case 'REMOVE_ITEM':
      return state.filter(i => i.key !== action.payload.key)
    case 'UPDATE_QTY':
      return state.map(i =>
        i.key === action.payload.key
          ? { ...i, quantity: Math.max(1, action.payload.quantity) }
          : i
      )
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart)
  const [drawerOpen, setDrawerOpen] = useReducerState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, dispatch, totalCount, subtotal, drawerOpen, setDrawerOpen }}
    >
      {children}
    </CartContext.Provider>
  )
}

// tiny helper so we don't need useState import in context
function useReducerState(initial) {
  return useReducer((_, v) => v, initial)
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
