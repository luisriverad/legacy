import { moments } from '../data/content'
import Mark from './Mark'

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
        {/* Marco de video branded */}
        <div className="mt-16 group relative">
          <span className="pointer-events-none absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-accent/70 z-20" />
          <span className="pointer-events-none absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-accent/70 z-20" />
          <span className="pointer-events-none absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-accent/70 z-20" />
          <span className="pointer-events-none absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-accent/70 z-20" />
          <div className="relative aspect-video w-full overflow-hidden border border-border/60 bg-[#0d0b0a]">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/assets/apex-program.mp4"
              poster="/assets/apex-program.png"
              controls
              playsInline
              preload="metadata"
            />
            {/* Galón como sello de marca sobre el video */}
            <div className="pointer-events-none absolute bottom-4 right-4 z-10 opacity-80">
              <Mark size={40} strokeWidth={12} />
            </div>
          </div>
          <p className="mt-4 eyebrow text-center">Una probada de lo que se vive dentro</p>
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
