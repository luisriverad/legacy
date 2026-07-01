import Logo from './Logo'

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/60 border-b border-border/40">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center">
          <Logo markSize={38} textClass="text-2xl" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-[0.2em] text-white">
          <a href="#filosofia" className="hover:text-foreground transition">
            Filosofía
          </a>
          <a href="#programas" className="hover:text-foreground transition">
            Programas
          </a>
          <a href="#experiencia" className="hover:text-foreground transition">
            Experiencia
          </a>
          <a href="#comunidad" className="hover:text-foreground transition">
            Comunidad
          </a>
        </nav>
        <a
          href="#cta"
          className="text-xs uppercase tracking-[0.22em] px-4 py-2 border border-foreground/30 hover:bg-foreground hover:text-background transition"
        >
          Aplicar
        </a>
      </div>
    </header>
  )
}
