export default function Community() {
  return (
    <section id="comunidad" className="relative py-32 px-6 overflow-hidden">
      <img
        src="/assets/community.jpg"
        alt="Comunidad de graduados alrededor de una fogata"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex items-center gap-4 mb-6">
          <span className="inline-block w-8 h-px bg-accent" />
          <p className="eyebrow">La comunidad de graduados</p>
        </div>
        <h2 className="font-display text-[clamp(2.5rem,8vw,7rem)] text-balance max-w-5xl">
          Legacy no termina cuando termina el camp. <br />
          <span className="text-accent">Ahí empieza.</span>
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-10 max-w-5xl">
          <div className="border-t border-border/60 pt-6">
            <h3 className="font-display text-2xl">Hermandad</h3>
            <p className="mt-3 text-muted-foreground text-pretty">
              Personas que eligieron lo difícil cuando podían elegir lo cómodo.
            </p>
          </div>
          <div className="border-t border-border/60 pt-6">
            <h3 className="font-display text-2xl">Lenguaje propio</h3>
            <p className="mt-3 text-muted-foreground text-pretty">
              Símbolos, códigos y referencias que solo entienden quienes lo vivieron.
            </p>
          </div>
          <div className="border-t border-border/60 pt-6">
            <h3 className="font-display text-2xl">Red de apoyo</h3>
            <p className="mt-3 text-muted-foreground text-pretty">
              Una comunidad permanente para sostenerse, avanzar y nunca rendirse.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
