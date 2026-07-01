import type { Program } from '../data/content'

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <article
      id={program.id}
      className="group relative bg-background overflow-hidden flex flex-col scroll-mt-24"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={program.image}
          alt={program.code}
          className={`absolute inset-0 w-full h-full object-cover ${program.objectClass ?? ''} transition duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100`}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
        {!program.hideCode && (
          <div className="absolute top-6 left-6 font-mono text-lg tracking-[0.25em] text-accent">
            {program.code}
          </div>
        )}
      </div>
      <div className="px-8 md:px-9 pt-5 pb-8 md:pb-9 flex-1 flex flex-col">
        <span className="text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
          {program.audience}
        </span>
        <h3 className="mt-4 font-display text-2xl md:text-3xl text-balance">{program.title}</h3>
        <p className="mt-4 text-muted-foreground text-pretty text-sm leading-relaxed flex-1">
          {program.description}
        </p>
        <div className="mt-7 flex items-center justify-between border-t border-border/60 pt-5">
          <span className="text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            Próximas ediciones
          </span>
          <a href="#cta" className="text-xs uppercase tracking-[0.25em] text-accent">
            Aplicar →
          </a>
        </div>
      </div>
    </article>
  )
}
