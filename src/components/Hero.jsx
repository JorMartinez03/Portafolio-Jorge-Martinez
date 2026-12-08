import portfolioData from "../portfolioData";
import PerfilImg from "../assets/Perfil.png";

function Hero() {
  const { name, role, description } = portfolioData.hero;
  const { projects, skills } = portfolioData;

  const words = name.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const accent = words.slice(-2).join(" ");

  const stats = [
    { value: String(projects.length).padStart(2, "0"), label: "Proyectos" },
    { value: String(skills.length).padStart(2, "0"), label: "Habilidades" },
    { value: "SPA", label: "Arquitectura" },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid grid-fade opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-lagoon-500/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-lagoon-600/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="animate-fade-up mb-6 flex items-start gap-3">
            <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lagoon-400 opacity-70"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lagoon-400"></span>
            </span>
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-lagoon-300 sm:text-xs">
              {role}
            </p>
          </div>

          <h1 className="animate-fade-up animate-delay-1 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-sand-50 sm:text-6xl lg:text-7xl">
            {lead}
            <br />
            <span className="bg-gradient-to-r from-lagoon-200 via-lagoon-300 to-lagoon-500 bg-clip-text text-transparent">
              {accent}
            </span>
          </h1>

          <p className="animate-fade-up animate-delay-2 mt-6 max-w-xl text-base leading-relaxed text-sand-400 sm:text-lg">
            {description}
          </p>

          <div className="animate-fade-up animate-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#proyectos"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lagoon-500 px-7 font-semibold text-carbon-950 transition-colors duration-200 hover:bg-lagoon-400"
            >
              Ver proyectos
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>

            <a
              href="#contacto"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-carbon-600 px-7 font-semibold text-sand-300 transition-colors duration-200 hover:border-lagoon-500/60 hover:text-sand-50"
            >
              Contacto
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-carbon-600/60 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-semibold text-sand-50">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sand-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-xs justify-center lg:max-w-none lg:justify-end">
          <div className="relative">
            <div
              className="animate-soft-pulse absolute -inset-8 rounded-full bg-gradient-to-br from-lagoon-500/25 via-lagoon-600/10 to-transparent blur-3xl"
              aria-hidden="true"
            />
            <div className="relative rounded-full bg-gradient-to-br from-lagoon-200 via-lagoon-500 to-lagoon-600 p-[2px] shadow-2xl shadow-lagoon-600/20">
              <img
                src={PerfilImg}
                alt="Jorge Martínez"
                className="h-56 w-56 rounded-full border-[6px] border-carbon-950 object-cover sm:h-64 sm:w-64 lg:h-80 lg:w-80"
              />
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-carbon-600 bg-carbon-900/90 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-lagoon-300 backdrop-blur">
              Front-End · React
            </span>
          </div>
        </div>
      </div>

      <a
        href="#sobre-mi"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sand-500 transition-colors hover:text-lagoon-300 md:flex"
      >
        Scroll
        <svg
          className="h-4 w-4 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </a>
    </section>
  );
}

export default Hero;
