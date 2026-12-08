import portfolioData from "../portfolioData";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const socials = [
  {
    key: "github",
    label: "GitHub",
    description: "Repositorios y código",
    icon: (
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    ),
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    description: "Perfil profesional",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    description: "Contenido y día a día",
    icon: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    ),
  },
];

function Contact() {
  const { contact } = portfolioData;

  return (
    <section id="contacto" className="relative scroll-mt-20 overflow-hidden py-14 sm:py-16">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-lagoon-500/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-carbon-600/80 to-transparent" />

        <div className="grid gap-10 pt-8 sm:pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <SectionLabel>Contacto</SectionLabel>

            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-sand-50 sm:text-4xl lg:text-5xl">
              Estoy abierto a nuevas{" "}
              <span className="text-lagoon-300">oportunidades</span> y
              colaboraciones.
            </h2>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sand-50 px-6 text-sm font-bold text-carbon-950 transition-colors duration-200 hover:bg-lagoon-200"
              >
                Enviar correo
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M13 6l6 6-6 6"
                  />
                </svg>
              </a>

              <span className="font-mono text-xs text-sand-500">
                {contact.email}
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-3">
              {socials.map((social) => (
                <a
                  key={social.key}
                  href={contact[social.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-carbon-600/70 bg-carbon-800/40 px-5 py-4 transition-all duration-200 hover:border-lagoon-500/40 hover:bg-carbon-800/70"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-carbon-700/80 text-sand-300 transition-colors duration-200 group-hover:text-lagoon-300">
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {social.icon}
                      </svg>
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-sand-100">
                        {social.label}
                      </span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-sand-500">
                        {social.description}
                      </span>
                    </span>
                  </span>

                  <svg
                    className="h-4 w-4 shrink-0 text-sand-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-lagoon-300"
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
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
