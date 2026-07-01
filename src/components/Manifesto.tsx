import { manifesto } from '../data/content'
import Mark from './Mark'
import { MarkWatermark } from './BrandMotifs'

export default function Manifesto() {
  return (
    <section className="relative py-40 px-6 border-y border-border/60 bg-background overflow-hidden">
      <MarkWatermark side="center" size="clamp(420px, 60vw, 820px)" className="opacity-[0.05]" />
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex justify-center mb-6">
          <Mark size={40} strokeWidth={12} />
        </div>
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
          <div className="flex justify-center pt-4">
            <Mark size={56} strokeWidth={11} className="opacity-90" />
          </div>
        </div>
      </div>
    </section>
  )
}
