import styles from './QuantityPicker.module.scss'

export default function QuantityPicker({ value, onChange, min = 1, max = 10, disabled }) {
  return (
    <div className={`${styles.picker} ${disabled ? styles.disabled : ''}`}>
      <button
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
      >
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
      >
        +
      </button>
    </div>
  )
}
