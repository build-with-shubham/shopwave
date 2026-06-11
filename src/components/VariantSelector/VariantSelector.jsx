import { stockStatus } from '../../data/variants'
import styles from './VariantSelector.module.scss'

export default function VariantSelector({
  colors,
  sizes,
  stockMap,
  selectedColor,
  selectedSize,
  onColorChange,
  onSizeChange,
}) {
  return (
    <div className={styles.selector}>
      {colors.length > 1 && (
        <div className={styles.group}>
          <p className={styles.label}>
            Colour: <span className={styles.selectedValue}>{selectedColor?.name}</span>
          </p>
          <div className={styles.swatches}>
            {colors.map(color => (
              <button
                key={color.name}
                className={`${styles.swatch} ${selectedColor?.name === color.name ? styles.swatchActive : ''}`}
                style={{ '--swatch-color': color.hex }}
                onClick={() => onColorChange(color)}
                aria-label={color.name}
                aria-pressed={selectedColor?.name === color.name}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size buttons */}
      <div className={styles.group}>
        <p className={styles.label}>
          Size: <span className={styles.selectedValue}>{selectedSize}</span>
        </p>
        <div className={styles.sizes}>
          {sizes.map(size => {
            const status = stockStatus(stockMap, selectedColor?.name, size)
            return (
              <button
                key={size}
                className={`${styles.sizeBtn} ${styles[status]} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                onClick={() => status !== 'sold-out' && onSizeChange(size)}
                disabled={status === 'sold-out'}
                aria-label={`${size}${status === 'sold-out' ? ' — sold out' : status === 'low-stock' ? ' — low stock' : ''}`}
                aria-pressed={selectedSize === size}
                data-status={status}
              >
                {size}
                {status === 'sold-out' && <span className={styles.strikethrough} aria-hidden="true" />}
              </button>
            )
          })}
        </div>
        <div className={styles.legend}>
          <span className={`${styles.legendItem} ${styles['low-stock']}`}>Low stock</span>
          <span className={`${styles.legendItem} ${styles['sold-out']}`}>Sold out</span>
        </div>
      </div>
    </div>
  )
}
