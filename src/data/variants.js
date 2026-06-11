// Fake Store API only has 4 categories; we derive variants deterministically by product id

export const COLORS = [
  { name: 'Onyx', hex: '#1a1a1a' },
  { name: 'Ivory', hex: '#f5f0e8' },
  { name: 'Slate', hex: '#708090' },
  { name: 'Terracotta', hex: '#c0714f' },
  { name: 'Forest', hex: '#3a6b4e' },
  { name: 'Cobalt', hex: '#2c4f8c' },
]

export const SIZES_CLOTHING = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const SIZES_GENERIC = ['One Size']
export const SIZES_JEWELRY = ['XS/S', 'M/L']

export function getVariants(product) {
  if (!product) return { colors: [], sizes: [], stockMap: {} }

  const id = product.id
  const cat = product.category

  // Pick 3–4 colours seeded by product id
  const colorCount = 2 + (id % 3)
  const colors = COLORS.slice(id % COLORS.length).concat(COLORS).slice(0, colorCount)

  // Pick sizes based on category
  let sizes
  if (cat === "men's clothing" || cat === "women's clothing") {
    sizes = SIZES_CLOTHING
  } else if (cat === 'jewelery') {
    sizes = SIZES_JEWELRY
  } else {
    sizes = SIZES_GENERIC
  }

  // Build a stock map: each color+size combo gets a stock value (0 = sold out)
  const stockMap = {}
  colors.forEach(color => {
    sizes.forEach(size => {
      const seed = (id * 7 + color.name.length * 3 + size.length * 5) % 20
      // ~15% sold out, ~20% low stock (1–3), rest in stock
      stockMap[`${color.name}__${size}`] =
        seed < 3 ? 0 : seed < 7 ? seed - 2 : 10 + seed
    })
  })

  return { colors, sizes, stockMap }
}

export function stockStatus(stockMap, colorName, size) {
  const qty = stockMap[`${colorName}__${size}`]
  if (qty === undefined) return 'unavailable'
  if (qty === 0) return 'sold-out'
  if (qty <= 3) return 'low-stock'
  return 'in-stock'
}

/** Fake thumbnails — reuse main image + slight query variation */
export function getThumbnails(product) {
  if (!product) return []
  return [product.image, product.image, product.image, product.image]
}

/** If product rating >= 4.5 show a sale price */
export function getSalePrice(product) {
  if (!product) return null
  if (product.rating?.rate >= 4.5) {
    return +(product.price * 0.82).toFixed(2)
  }
  return null
}
