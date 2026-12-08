import portfolioData from "../portfolioData";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

function SpaProject() {
  const { spaProject } = portfolioData;

  return (
    <section id="spa-final" className="relative scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-carbon-600/80 to-transparent" />

        <div className="pt-8 sm:pt-10">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>Proyecto</SectionLabel>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-sand-50 sm:text-4xl lg:text-5xl">
                  Destacado<span className="text-lagoon-300">.</span>
                </h2>
              </div>

              {spaProject.logo && (
                <img
                  src={spaProject.logo}
                  alt="Logo de Clubs UNID"
                  className="h-16 w-auto object-contain drop-shadow-lg sm:h-20"
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 overflow-hidden rounded-3xl border border-carbon-600/70 bg-gradient-to-b from-carbon-800/70 via-carbon-800/30 to-carbon-900/30">
              <div className="border-b border-carbon-600/60 p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-sand-50 sm:text-3xl">
                    {spaProject.title}
                  </h3>

                  <span className="inline-flex items-center gap-2 rounded-full border border-lagoon-500/30 bg-lagoon-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lagoon-400 opacity-75"></span>
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lagoon-400"></span>
                    </span>
                    En desarrollo activo
                  </span>
                </div>

                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sand-500">
                      El problema
                    </h4>
                    <p className="text-sm leading-relaxed text-sand-300 sm:text-[15px]">
                      {spaProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sand-500">
                      Público objetivo
                    </h4>
                    <p className="text-sm leading-relaxed text-sand-300 sm:text-[15px]">
                      {spaProject.target}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-10 p-7 sm:p-10">
                <div>
                  <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-lagoon-300">
                    Características principales
                  </h4>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {spaProject.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 rounded-xl border border-carbon-600/50 bg-carbon-800/40 p-4"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lagoon-500/15 text-lagoon-300">
                          <svg
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>
                        <span className="text-sm leading-relaxed text-sand-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {spaProject.team?.length > 0 && (
                  <div>
                    <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-lagoon-300">
                      Equipo del proyecto
                    </h4>

                    <div className="grid gap-4 sm:grid-cols-3">
                      {spaProject.team.map((member) => (
                        <div
                          key={member.name}
                          className="flex h-full flex-col rounded-xl border border-carbon-600/60 bg-carbon-800/50 p-5 transition-colors duration-300 hover:border-lagoon-500/30"
                        >
                          <div className="flex items-center gap-3">
                            {member.photo ? (
                              <img
                                src={member.photo}
                                alt={`Foto de ${member.name}`}
                                className="h-11 w-11 rounded-full object-cover ring-2 ring-lagoon-500/30"
                              />
                            ) : (
                              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-lagoon-500/30 bg-lagoon-500/10 text-sm font-bold text-lagoon-300">
                                {member.name.charAt(0)}
                              </span>
                            )}

                            <div className="min-w-0">
                              <p className="font-semibold text-sand-50">
                                {member.name}
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium leading-snug text-lagoon-300">
                                {member.role}
                              </p>
                            </div>
                          </div>

                          <p className="mt-4 text-xs leading-relaxed text-sand-400">
                            {member.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-6 border-t border-carbon-600/60 pt-8 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lagoon-400 opacity-75"></span>
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lagoon-500"></span>
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lagoon-300">
                        Estado actual
                      </span>
                      <p className="mt-1 max-w-xl text-sm leading-relaxed text-sand-300">
                        {spaProject.status}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 sm:shrink-0">
                    {spaProject.link && (
                      <a
                        href={spaProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-lagoon-500 px-5 text-sm font-semibold text-carbon-950 transition-colors duration-200 hover:bg-lagoon-400"
                      >
                        Ver sitio
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}

                    {spaProject.repo && (
                      <a
                        href={spaProject.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-carbon-600 px-5 text-sm font-medium text-sand-300 transition-colors duration-200 hover:border-lagoon-500/50 hover:text-sand-50"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                        Repositorio
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default SpaProject;
