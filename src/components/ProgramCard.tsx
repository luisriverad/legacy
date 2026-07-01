import { useEffect, useRef, useState } from 'react'
import type { Program } from '../data/content'

const CLIP_MS = 8000

export default function ProgramCard({ program }: { program: Program }) {
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function play() {
    window.clearTimeout(timer.current)

    if (program.video && videoRef.current) {
      const v = videoRef.current
      v.currentTime = 0
      setPlaying(true)
      void v.play()
      return
    }

    // Sin video: reinicia la animación Ken Burns de 8s
    setPlaying(false)
    requestAnimationFrame(() => {
      setPlaying(true)
      timer.current = window.setTimeout(() => setPlaying(false), CLIP_MS)
    })
  }

  return (
    <article
      id={program.id}
      className="group relative bg-background overflow-hidden flex flex-col scroll-mt-24"
    >
      <button
        type="button"
        onClick={play}
        aria-label={`Reproducir micro-clip de ${program.code}`}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer text-left"
      >
        {program.video ? (
          <video
            ref={videoRef}
            src={program.video}
            poster={program.image}
            muted
            playsInline
            preload="metadata"
            onEnded={() => setPlaying(false)}
            className={`absolute inset-0 w-full h-full object-cover ${program.objectClass ?? ''} ${
              playing ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
            } transition duration-700`}
          />
        ) : (
          <img
            src={program.image}
            alt={program.code}
            className={`absolute inset-0 w-full h-full object-cover ${program.objectClass ?? ''} ${
              playing
                ? 'kenburns-play'
                : 'opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-700'
            }`}
          />
        )}

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
        {!program.hideCode && (
          <div className="absolute top-6 left-6 font-mono text-lg tracking-[0.25em] text-accent">
            {program.code}
          </div>
        )}

        {/* Botón de reproducción (se oculta mientras corre el clip) */}
        {!playing && (
          <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-bone/70 bg-background/40 backdrop-blur-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-brand-bone ml-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        )}

        {/* Barra de progreso del clip (solo para el efecto animado sin video) */}
        {playing && !program.video && (
          <span className="absolute bottom-0 left-0 h-0.5 bg-accent kenburns-progress" />
        )}
      </button>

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
