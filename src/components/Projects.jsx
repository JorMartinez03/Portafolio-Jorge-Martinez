import portfolioData from "../portfolioData";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="proyectos" className="relative scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-carbon-600/80 to-transparent" />

        <div className="pt-8 sm:pt-10">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>Portafolio</SectionLabel>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-sand-50 sm:text-4xl lg:text-5xl">
                  Proyectos{" "}
                  <span className="text-lagoon-300">seleccionados</span>
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sand-500">
                {String(projects.length).padStart(2, "0")} trabajos
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-7 md:grid-cols-2">
            {projects.map((project, index) => {
              const [projectName, projectSubtitle] = project.title.split(" | ");
              const isContained = project.imageFit === "contain";

              const imageClasses = isContained
                ? "w-full aspect-[16/9] object-contain bg-carbon-950"
                : "w-full aspect-[16/9] object-cover";

              const image = (
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className={`${imageClasses} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                />
              );

              return (
                <Reveal
                  key={project.title}
                  delay={(index % 2) * 90}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-carbon-600/70 bg-carbon-800/40 transition-all duration-300 hover:-translate-y-1 hover:border-lagoon-500/40 hover:shadow-2xl hover:shadow-carbon-950/70">
                    <div className="relative overflow-hidden bg-carbon-950">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                          aria-label={`Abrir ${project.title}`}
                        >
                          {image}
                        </a>
                      ) : (
                        image
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      <span className="absolute left-3 top-3 rounded-full border border-carbon-600/60 bg-carbon-950/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-sand-300 backdrop-blur">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {project.link && (
                        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-carbon-950/70 text-sand-200 opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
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
                              d="M7 17L17 7M17 7H8m9 0v9"
                            />
                          </svg>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-sand-50">
                        {projectName}
                      </h3>

                      {projectSubtitle && (
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-lagoon-300">
                          {projectSubtitle}
                        </p>
                      )}

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-sand-400">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-carbon-600/80 bg-carbon-700/50 px-3 py-1 text-[11px] font-medium text-sand-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lagoon-300 transition-colors duration-200 hover:text-lagoon-200"
                        >
                          Ver proyecto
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
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
