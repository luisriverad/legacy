import Mark from './Mark'

interface LogoProps {
  /** Pixel size of the chevron mark. */
  markSize?: number
  /** Tailwind text-size class for the wordmark. */
  textClass?: string
  className?: string
}

/**
 * Logo oficial de Legacy Camps: marca Apex (tres galones ascendentes,
 * el superior en ember #D7431E) + wordmark "LEGACY CAMPS" en Oswald.
 */
export default function Logo({
  markSize = 26,
  textClass = 'text-lg',
  className = '',
}: LogoProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Mark size={markSize} />
      <span className={`font-logo font-bold ${textClass} tracking-[0.18em] leading-none uppercase`}>
        Legacy Camps
      </span>
    </span>
  )
}
