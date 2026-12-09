// Category icon tile. `scale` shrinks/grows the whole tile (1 = 56px).
export default function ServiceIcon({ type, scale = 1, className = '' }) {
  return (
    <span
      className={`svc-ic svc-ic--${type} ${className}`}
      style={{ '--k': scale }}
      aria-hidden="true"
    >
      <i />
    </span>
  )
}
