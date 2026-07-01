const BONE = '#ECE6D8'
const A = '#D7431E'

type GlyphId = 'apex' | 'ares' | 'nexus' | 'kairos' | 'pactum' | 'ethos' | 'ignia'

const glyphs: Record<GlyphId, JSX.Element> = {
  apex: (
    <>
      <polyline points="14,44 32,14 50,44" fill="none" stroke={BONE} strokeWidth="3.2" strokeLinejoin="miter" />
      <polygon points="32,14 41,30 23,30" fill={A} />
      <line x1="12" y1="50" x2="52" y2="50" stroke={BONE} strokeWidth="3.2" />
    </>
  ),
  ares: (
    <>
      <line x1="32" y1="26" x2="32" y2="52" stroke={BONE} strokeWidth="3.4" />
      <line x1="32" y1="48" x2="24" y2="57" stroke={BONE} strokeWidth="3.4" />
      <line x1="32" y1="48" x2="40" y2="57" stroke={BONE} strokeWidth="3.4" />
      <polygon points="32,6 19,30 45,30" fill={BONE} />
      <polygon points="32,6 25,21 39,21" fill={A} />
    </>
  ),
  nexus: (
    <>
      <g fill="none" stroke={BONE} strokeWidth="3">
        <line x1="32" y1="14" x2="16" y2="44" />
        <line x1="32" y1="14" x2="48" y2="44" />
        <line x1="16" y1="44" x2="48" y2="44" />
      </g>
      <circle cx="32" cy="14" r="5.5" fill={A} />
      <circle cx="16" cy="46" r="5" fill={BONE} />
      <circle cx="48" cy="46" r="5" fill={BONE} />
    </>
  ),
  kairos: (
    <>
      <g fill="none" stroke={BONE} strokeWidth="3">
        <circle cx="32" cy="32" r="17" />
        <line x1="32" y1="32" x2="32" y2="20" />
        <line x1="32" y1="32" x2="42" y2="38" />
        <line x1="32" y1="6" x2="32" y2="12" />
        <line x1="32" y1="52" x2="32" y2="58" />
        <line x1="6" y1="32" x2="12" y2="32" />
        <line x1="52" y1="32" x2="58" y2="32" />
      </g>
      <circle cx="32" cy="32" r="3.4" fill={A} />
    </>
  ),
  pactum: (
    <g fill="none" strokeWidth="3.2" strokeLinejoin="round">
      <path d="M30,18 a12,12 0 1,0 0,24" stroke={BONE} />
      <path d="M34,22 a12,12 0 1,1 0,20" stroke={A} />
    </g>
  ),
  ethos: (
    <>
      <path d="M32,10 L50,17 V33 C50,45 42,52 32,56 C22,52 14,45 14,33 V17 Z" fill="none" stroke={BONE} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M32,24 L38,35 H26 Z" fill={A} />
      <line x1="26" y1="40" x2="38" y2="40" stroke={A} strokeWidth="3" />
    </>
  ),
  ignia: (
    <>
      <path d="M32,8 C38,22 52,28 52,42 a20,20 0 0,1 -40,0 C12,30 23,28 24,18 C28,23 29,28 28,35 C32,29 32,21 32,8 Z" fill="none" stroke={BONE} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M32,30 C35,38 40,40 40,47 a8,8 0 0,1 -16,0 C24,41 29,38 32,30 Z" fill={A} />
    </>
  ),
}

export interface SubBrand {
  glyph: GlyphId
  name: string
  tag?: string
  kicker: string
  /** Ancla del programa correspondiente (ej. '#ares') para navegar al hacer clic. */
  href?: string
}

export default function SubBrandCard({ glyph, name, tag, kicker, href }: SubBrand) {
  const Root = href ? 'a' : 'div'
  return (
    <Root
      {...(href ? { href } : {})}
      className="group relative aspect-square w-full bg-[#14110F] rounded-xl border border-border/50 flex flex-col items-center justify-center gap-3 px-4 text-center transition duration-300 hover:border-accent/60 hover:bg-[#181512] cursor-pointer"
    >
      <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-brand-bone/25" />
      <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-brand-bone/25" />
      <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-brand-bone/25" />
      <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-brand-bone/25" />
      <svg width="58" height="58" viewBox="0 0 64 64" aria-hidden="true">
        {glyphs[glyph]}
      </svg>
      <div className="flex items-baseline gap-1.5">
        <span className="font-logo font-bold text-2xl tracking-[0.1em] uppercase text-brand-bone leading-none">
          {name}
        </span>
        {tag && <span className="font-logo font-bold text-2xl text-accent leading-none">{tag}</span>}
      </div>
      <p className="font-support font-semibold text-sm md:text-[0.95rem] tracking-[0.05em] uppercase text-brand-bone/80 leading-snug whitespace-pre-line">
        {kicker}
      </p>
    </Root>
  )
}
