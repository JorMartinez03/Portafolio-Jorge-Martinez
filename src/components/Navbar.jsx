import { useEffect, useState } from "react";
import portfolioData from "../portfolioData";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const { contact } = portfolioData;

  const links = [
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#spa-final", label: "Destacado" },
    { href: "#contacto", label: "Contacto" },
  ];

  useEffect(() => {
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-carbon-600/60 bg-carbon-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#hero" className="flex items-center">
            <span className="font-display text-base font-semibold tracking-tight text-sand-50">
              Jorge Martínez
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-sand-400 transition-colors duration-200 hover:text-sand-50"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-sand-50 px-4 py-2 text-[13px] font-bold text-carbon-950 transition-colors duration-200 hover:bg-lagoon-200"
            >
              Hablemos
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 17L17 7M17 7H8m9 0v9"
                />
              </svg>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-sand-400 transition-colors hover:bg-carbon-800 hover:text-sand-50 md:hidden"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Barra de progreso de lectura */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-carbon-600/40">
        <div
          className="h-full bg-gradient-to-r from-lagoon-500 to-lagoon-300 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {isOpen && (
        <div className="border-t border-carbon-600/60 bg-carbon-950/95 backdrop-blur-xl md:hidden">
          <div className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-sand-300 transition-colors hover:bg-carbon-800 hover:text-sand-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${contact.email}`}
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sand-50 px-4 py-2.5 text-sm font-bold text-carbon-950"
            >
              Hablemos
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
