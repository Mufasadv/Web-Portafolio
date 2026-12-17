import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { LocaleSwitcher } from "./locale-switcher";

export const Navbar = async () => {
  const dict = await getDictionary();
  const locale = await getLocale();

  const links = [
    { href: "#sobre-mi", label: dict.nav.about },
    { href: "#experiencia", label: dict.nav.experience },
    { href: "#habilidades", label: dict.nav.skills },
    { href: "#educacion", label: dict.nav.education },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between gap-4">
        <a
          href={`/${locale}`}
          className="text-xl md:text-2xl whitespace-nowrap tracking-wide text-white font-bold hover:text-accent transition-colors"
          style={{ fontFamily: "var(--font-raverist)" }}
        >
          Matias Castro
        </a>
        <div className="flex items-center gap-5">
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative hover:text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="text-accent hover:text-accent-hover transition-colors font-medium"
            >
              {dict.nav.contact}
            </a>
          </div>
          <LocaleSwitcher locale={locale} />
        </div>
      </div>
    </nav>
  );
};
