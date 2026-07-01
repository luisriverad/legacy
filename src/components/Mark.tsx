interface MarkProps {
  /** Pixel size (width & height) del galón. */
  size?: number | string
  /** Color de los dos galones inferiores. */
  boneColor?: string
  /** Color del galón superior (acento). */
  emberColor?: string
  /** Grosor de trazo en el viewBox 0-100. */
  strokeWidth?: number
  className?: string
}

/**
 * Marca Apex de Legacy Camps: tres galones ascendentes, el superior en ember.
 * Componente aislado y reutilizable para usar el símbolo de la marca en
 * cualquier parte (logo, watermarks, divisores, viñetas, indicadores).
 */
export default function Mark({
  size = 26,
  boneColor = '#ECE6D8',
  emberColor = '#D7431E',
  strokeWidth = 13,
  className = '',
}: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <polyline points="16,92 50,58 84,92" fill="none" stroke={boneColor} strokeWidth={strokeWidth} strokeLinejoin="miter" />
      <polyline points="26,64 50,40 74,64" fill="none" stroke={boneColor} strokeWidth={strokeWidth} strokeLinejoin="miter" />
      <polyline points="36,36 50,22 64,36" fill="none" stroke={emberColor} strokeWidth={strokeWidth} strokeLinejoin="miter" />
    </svg>
  )
}
