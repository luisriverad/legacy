import { moments } from '../data/content'

export default function Experience() {
  return (
    <section id="experiencia" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block w-8 h-px bg-accent" />
            <p className="eyebrow">Qué se vive dentro</p>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] text-balance">
            No te lo contamos todo. <br />
            <span className="text-muted-foreground">Se vive.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl text-pretty">
            Lo que sí podemos decirte es que sales distinto. Y que vas a recordar cosas de ti mismo
            que habías olvidado.
          </p>
        </div>
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border/60">
          {moments.map((moment, i) => (
            <div
              key={i}
              className="bg-background p-8 min-h-[14rem] flex flex-col justify-between"
            >
              <span className="font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-xl">{moment.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">{moment.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
