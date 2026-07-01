import Logo from './Logo'

const programLinks = [
  { href: '#apex-72', label: 'APEX 72' },
  { href: '#nexus', label: 'Nexus' },
  { href: '#kairos', label: 'Kairos' },
  { href: '#pactum', label: 'Pactum' },
  { href: '#ethos', label: 'Ethos' },
  { href: '#ignia', label: 'Ignia' },
]

const brandLinks = [
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#comunidad', label: 'Comunidad' },
  { href: '#cta', label: 'Aplicar' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-14">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
        <div>
          <Logo markSize={60} textClass="text-3xl md:text-4xl" />
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Plataforma de experiencias transformacionales. Tus límites están más lejos de lo que
            crees.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-16 gap-y-6 text-xs uppercase tracking-[0.22em]">
          <div className="space-y-3">
            <p className="text-muted-foreground">Programas</p>
            {programLinks.map((link) => (
              <a key={link.href} href={link.href} className="block hover:text-accent">
                {link.label}
              </a>
            ))}
          </div>
          <div className="space-y-3">
            <p className="text-muted-foreground">Marca</p>
            {brandLinks.map((link) => (
              <a key={link.href} href={link.href} className="block hover:text-accent">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="hairline mt-12" />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <span>© {new Date().getFullYear()} Legacy Camps</span>
        <span className="text-accent">Never Give Up.</span>
      </div>
    </footer>
  )
}
