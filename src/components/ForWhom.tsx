import { forWhom } from '../data/content'

export default function ForWhom() {
  return (
    <section className="relative py-32 px-6 bg-secondary/40 border-y border-border/60">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block w-8 h-px bg-accent" />
            <p className="eyebrow">Para quién es</p>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
            No es para todos. <span className="text-muted-foreground">Es para quien decide.</span>
          </h2>
        </div>
        <ul className="mt-16 grid md:grid-cols-2 gap-px bg-border border border-border/60">
          {forWhom.map((item, i) => (
            <li key={i} className="bg-background p-8 flex items-start gap-6">
              <span className="font-mono text-xs text-accent pt-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-lg text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
