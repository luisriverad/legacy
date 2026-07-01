import { principles } from '../data/content'
import { MarkWatermark } from './BrandMotifs'

export default function Philosophy() {
  return (
    <section
      id="filosofia"
      className="relative pt-14 pb-14 px-6 bg-secondary/40 border-y border-border/60 overflow-hidden"
    >
      <MarkWatermark side="right" size="clamp(320px, 42vw, 600px)" className="opacity-[0.04]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block w-8 h-px bg-accent" />
            <p className="eyebrow">La filosofía Legacy</p>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
            Cinco principios. <br />
            Una sola forma de avanzar.
          </h2>
        </div>
        <ol className="mt-10">
          {principles.map((p, i) => (
            <li
              key={p.number}
              className={`grid md:grid-cols-12 gap-6 py-6 px-2 ${
                i > 0 ? 'border-t border-border/60' : ''
              }`}
            >
              <div className="md:col-span-1 font-mono text-sm text-accent">{p.number}</div>
              <h3 className="md:col-span-7 font-display text-2xl md:text-3xl text-balance">
                {p.title}
              </h3>
              <p className="md:col-span-4 text-muted-foreground text-pretty">{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
