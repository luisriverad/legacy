import { programs } from '../data/content'
import ProgramCard from './ProgramCard'

export default function Programs() {
  return (
    <section id="programas" className="relative pt-14 pb-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block w-8 h-px bg-accent" />
            <p className="eyebrow">Programas</p>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
            Seis caminos. <span className="text-muted-foreground">Un mismo fuego.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl text-pretty">
            Legacy Camps tiene un camino para cada etapa: adultos que quieren probarse al límite,
            padres e hijos que buscan fortalecer el vínculo, padre/hija o madre/hijo en una
            experiencia de vida, jóvenes forjando el carácter, equipos que deben confiar bajo presión
            extrema y mujeres listas para reconectar con su fuerza interior. Todos comparten el mismo
            propósito. Salir de la comodidad, poner a prueba el carácter y{' '}
            <span className="text-foreground">redefinir sus límites mentales</span>.
          </p>
        </div>
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border/60">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  )
}
