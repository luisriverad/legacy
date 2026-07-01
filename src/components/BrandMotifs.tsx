import Mark from './Mark'

type Corner = 'left' | 'right' | 'center'

interface WatermarkProps {
  /** Tamaño del galón (px o valor CSS, admite clamp()). */
  size?: number | string
  /** Posición horizontal dentro de la sección. */
  side?: Corner
  /** Opacidad del watermark (0-100 en escala Tailwind arbitraria). */
  className?: string
}

/**
 * Galón gigante, monocromo y semitransparente que sangra por el borde de una
 * sección para reforzar la presencia de la marca sin competir con el contenido.
 * Se coloca dentro de una sección `relative overflow-hidden`.
 */
export function MarkWatermark({
  size = 'clamp(320px, 45vw, 640px)',
  side = 'right',
  className = 'opacity-[0.04]',
}: WatermarkProps) {
  const pos =
    side === 'left'
      ? '-left-24 top-1/2 -translate-y-1/2'
      : side === 'center'
        ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
        : '-right-24 top-1/2 -translate-y-1/2'
  return (
    <div className={`pointer-events-none absolute z-0 select-none ${pos} ${className}`} aria-hidden="true">
      <Mark size={size} boneColor="#ECE6D8" emberColor="#D7431E" strokeWidth={10} />
    </div>
  )
}

/**
 * Divisor de secciones: una hairline interrumpida por el galón de la marca
 * al centro. Reemplaza a las líneas planas para sembrar el símbolo en el ritmo
 * vertical de la página.
 */
export function MarkDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-8 ${className}`} aria-hidden="true">
      <span className="hairline flex-1" />
      <Mark size="clamp(96px, 14vw, 200px)" strokeWidth={10} className="opacity-90" />
      <span className="hairline flex-1" />
    </div>
  )
}
