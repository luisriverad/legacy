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
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="shrink-0"
      >
        <polyline points="16,92 50,58 84,92" fill="none" stroke="#ECE6D8" strokeWidth="13" strokeLinejoin="miter" />
        <polyline points="26,64 50,40 74,64" fill="none" stroke="#ECE6D8" strokeWidth="13" strokeLinejoin="miter" />
        <polyline points="36,36 50,22 64,36" fill="none" stroke="#D7431E" strokeWidth="13" strokeLinejoin="miter" />
      </svg>
      <span className={`font-logo font-bold ${textClass} tracking-[0.18em] leading-none uppercase`}>
        Legacy Camps
      </span>
    </span>
  )
}
