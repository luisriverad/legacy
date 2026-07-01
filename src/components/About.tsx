import { MarkWatermark } from './BrandMotifs'

export default function About() {
  return (
    <section className="relative pt-14 pb-12 px-6 overflow-hidden">
      <MarkWatermark side="left" size="clamp(280px, 38vw, 520px)" className="opacity-[0.035]" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="h-px w-full bg-accent mb-8" />
        <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
          No es turismo. <span className="text-muted-foreground">No es recreación.</span> No es
          motivación de fin de semana.
        </h2>
        <div className="mt-10 space-y-6 text-lg text-muted-foreground max-w-2xl text-pretty">
          <p>
            Legacy Camps existe para quienes entienden que crecer exige incomodidad, decisión y
            carácter.{' '}
            <span className="text-foreground font-extrabold uppercase">
              Aquí el reto es el camino para revelar lo que una persona trae dentro cuando se queda
              sin excusas
            </span>
            . Cada campamento está diseñado para que quienes lo viven salgan más
            fuertes, más conscientes y unidos a una comunidad que comparte una misma convicción:{' '}
            <span className="text-foreground">el límite no es el final</span>.
          </p>
        </div>
      </div>
    </section>
  )
}
