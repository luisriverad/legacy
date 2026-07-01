import { safetyItems } from '../data/content'

export default function Safety() {
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block w-8 h-px bg-accent" />
            <p className="eyebrow">Seguridad y criterio</p>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
            Intensidad <span className="text-muted-foreground">con responsabilidad.</span>
          </h2>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-border self-start border border-border/60">
          {safetyItems.map((item, i) => (
            <div key={i} className="bg-background p-8">
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground text-pretty">{item.description}</p>
            </div>
          ))}
          <p className="sm:col-span-2 bg-background p-8 text-muted-foreground">
            Legacy Camps reta a las personas.{' '}
            <span className="text-foreground">No improvisa con ellas.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
