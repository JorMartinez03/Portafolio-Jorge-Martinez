import portfolioData from "../portfolioData";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const skillGroups = [
  {
    title: "Front-end",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "React Router",
      "Consumo de APIs REST",
      "Arquitectura SPA / PWA",
    ],
  },
  {
    title: "Herramientas",
    items: [
      "Git & GitHub",
      "Vite",
      "NPM (Node Package Manager)",
      "Despliegue en Vercel",
      "Visual Studio Code (VS Code)",
    ],
  },
  {
    title: "Fundamentos",
    items: [
      "Lógica de Programación",
      "Bases de Datos (SQL & NoSQL)",
      "Metodologías Ágiles (Scrum)",
    ],
  },
];

function About() {
  const { about, skills } = portfolioData;

  const knownSkills = new Set(skillGroups.flatMap((group) => group.items));
  const extraSkills = skills.filter((skill) => !knownSkills.has(skill));

  const groups =
    extraSkills.length > 0
      ? [...skillGroups, { title: "Otros", items: extraSkills }]
      : skillGroups;

  return (
    <section id="sobre-mi" className="relative scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-carbon-600/80 to-transparent" />

        <div className="pt-8 sm:pt-10">
          <Reveal>
            <SectionLabel>Perfil</SectionLabel>
            <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-sand-50 sm:text-4xl lg:text-5xl">
              Sobre <span className="text-lagoon-300">mí</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="space-y-8">
              <Reveal>
                <div className="border-l-2 border-lagoon-500/40 pl-6">
                  <p className="text-lg leading-relaxed text-sand-300 sm:text-xl">
                    {about.interests[0]}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="rounded-2xl border border-carbon-600/70 bg-carbon-800/40 p-6 sm:p-7">
                  <div className="mb-3 flex items-center gap-2.5">
                    <svg
                      className="h-4 w-4 text-lagoon-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lagoon-300">
                      Aprendiendo ahora
                    </h3>
                  </div>
                  <p className="leading-relaxed text-sand-400">
                    {about.learningAreas[0]}
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="rounded-2xl border border-carbon-600/70 bg-carbon-800/40 p-6 sm:p-7 lg:sticky lg:top-24">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lagoon-300">
                    Habilidades
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sand-500">
                    {skills.length} total
                  </span>
                </div>

                <div className="space-y-6">
                  {groups.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sand-500">
                        {group.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-carbon-600/80 bg-carbon-700/50 px-3 py-1.5 text-[13px] font-medium text-sand-300 transition-colors duration-200 hover:border-lagoon-500/40 hover:text-sand-100"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
