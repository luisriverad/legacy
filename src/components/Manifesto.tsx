import { manifesto } from '../data/content'

export default function Manifesto() {
  return (
    <section className="relative py-40 px-6 border-y border-border/60 bg-background">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow text-center">Manifiesto</p>
        <div className="mt-12 space-y-8 text-center">
          {manifesto.map((line, i) => (
            <p
              key={i}
              className="font-display text-[clamp(1.5rem,3.5vw,2.75rem)] leading-tight text-balance"
            >
              {line}
            </p>
          ))}
          <p className="font-display text-[clamp(2.5rem,7vw,6rem)] text-accent pt-8 tracking-wider">
            Never Give Up.
          </p>
        </div>
      </div>
    </section>
  )
}
