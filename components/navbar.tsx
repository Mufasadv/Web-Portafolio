export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-2xl tracking-wide text-white font-bold hover:text-accent transition-colors" style={{ fontFamily: "var(--font-raverist)" }}>
          Matias Castro
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          {[
            { href: "#sobre-mi", label: "Sobre mí" },
            { href: "#experiencia", label: "Experiencia" },
            { href: "#habilidades", label: "Habilidades" },
            { href: "#educacion", label: "Educación" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative hover:text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a href="#contacto" className="text-accent hover:text-accent-hover transition-colors font-medium">
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
};
