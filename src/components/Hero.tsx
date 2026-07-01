import type { SubBrand } from './SubBrandCard'
import SubBrandCard from './SubBrandCard'
import Mark from './Mark'

const subBrands: SubBrand[] = [
  { glyph: 'apex', name: 'APEX', kicker: 'Adultos al límite máximo', href: '#apex-72' },
  { glyph: 'ares', name: 'ODYSSEY', kicker: 'Padres e hijos, vínculo\ny masculinidad sana', href: '#ares' },
  { glyph: 'nexus', name: 'NEXUS', kicker: 'Padre / hija o madre / hijo,\nvínculo eterno', href: '#nexus' },
  { glyph: 'kairos', name: 'INVICTUS', kicker: 'Jóvenes forjando carácter', href: '#kairos' },
  { glyph: 'pactum', name: 'PACTUM', kicker: 'Equipos de trabajo, presión extrema', href: '#pactum' },
  { glyph: 'ignia', name: 'IGNIA', kicker: 'Sólo mujeres, fuego y carácter', href: '#ignia' },
]

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <img
        src="/assets/hero-mountain.jpg"
        alt="Figura solitaria frente a una montaña al amanecer"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 gradient-night" />
      <div className="absolute inset-0 bg-grain mix-blend-overlay opacity-40" />
      {/* Galón gigante grabado en la montaña: la marca preside el Hero */}
      <div className="pointer-events-none absolute -right-32 top-24 z-0 opacity-[0.06] select-none" aria-hidden="true">
        <Mark size="clamp(360px, 52vw, 720px)" strokeWidth={9} />
      </div>
      {/* Indicador de scroll con el galón ascendente */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2" aria-hidden="true">
        <Mark size={28} strokeWidth={12} className="mark-rise" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-20 min-h-screen flex flex-col justify-end">
        <p className="eyebrow mb-8 text-sm md:text-base">Donde el carácter se pone a prueba</p>
        <h1 className="font-display text-[clamp(2.5rem,7.5vw,7rem)] leading-[1.08] text-balance max-w-6xl">
          Tus límites están <br className="hidden sm:block" />
          <span className="text-muted-foreground">más lejos</span> de lo que crees.
        </h1>
        <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <p className="max-w-xl text-base md:text-lg text-muted-foreground text-pretty">
            Legacy Camps son campamentos intensivos donde el carácter se pone a prueba. Cada programa
            reta el cuerpo, fortalece la mente y revela una verdad simple:{' '}
            <span className="text-foreground font-extrabold uppercase">todavía puedes más</span>. Quienes lo viven se convierten
            en parte de una comunidad unida por el reto, el carácter y la decisión de nunca rendirse.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <a
              href="#cta"
              className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-7 py-4 uppercase tracking-[0.22em] text-xs font-medium ember-glow hover:bg-ember hover:text-ember-foreground transition"
            >
              Quiero vivir la experiencia <span>→</span>
            </a>
            <a
              href="#programas"
              className="inline-flex items-center gap-3 px-7 py-4 uppercase tracking-[0.22em] text-xs border border-foreground/30 hover:border-foreground transition"
            >
              Descubre tu próximo camp
            </a>
          </div>
        </div>
        <div className="mt-16 pt-10 border-t border-border/40 flex flex-col items-center gap-10">
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <Mark size={44} strokeWidth={12} className="hidden sm:block opacity-80" />
            <div className="font-display uppercase text-accent text-center leading-[0.95] tracking-[0.03em] text-4xl sm:text-6xl lg:text-7xl">
              Built by the hard way
            </div>
            <Mark size={44} strokeWidth={12} className="hidden sm:block opacity-80 -scale-x-100" />
          </div>
          <div className="mx-auto max-w-3xl grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {subBrands.map((b) => (
              <SubBrandCard key={b.name} {...b} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
