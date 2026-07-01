import { useState } from 'react'

export default function FinalCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!email) return
    // TODO: conectar a backend / servicio de captura de leads
    // (Formspree, correo, CRM, etc.). Por ahora solo confirma visualmente.
    setSubmitted(true)
  }

  return (
    <section
      id="cta"
      className="relative py-40 px-6 border-t border-border/60 overflow-hidden"
    >
      <div className="absolute inset-0 gradient-fire opacity-[0.08]" />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="eyebrow">Llamado final</p>
        <h2 className="mt-8 font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9] text-balance">
          Hay momentos que te cambian <br />
          <span className="text-muted-foreground">porque te obligan a conocerte.</span>
        </h2>
        <p className="mt-8 text-xl text-accent font-display tracking-wider">
          Legacy Camps es uno de ellos.
        </p>
        <div className="mt-14 max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row border border-border/80 bg-background/60 backdrop-blur">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSubmit()
              }}
              disabled={submitted}
              placeholder="Tu correo · te avisamos cuando se abra la próxima edición"
              className="flex-1 bg-transparent px-5 py-5 text-sm outline-none placeholder:text-muted-foreground/70 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-accent text-accent-foreground px-8 py-5 uppercase tracking-[0.22em] text-xs font-medium hover:bg-ember hover:text-ember-foreground transition"
            >
              {submitted ? 'Quedaste dentro' : 'Quiero formar parte'}
            </button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground uppercase tracking-[0.25em]">
            Sin spam. Solo aviso cuando abrimos cupos.
          </p>
        </div>
      </div>
    </section>
  )
}
