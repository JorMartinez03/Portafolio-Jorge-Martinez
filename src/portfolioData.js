import safenetImg from "./assets/Safenet1.png";
import scrumversoImg from "./assets/Scrumverso.webp";
import elicitAppImg from "./assets/ElicitApp.svg";
import pitLaneImg from "./assets/PitLane.jpg";

const portfolioData = {
  hero: {
    name: "Jorge Armando Martínez Maldonado",
    role: "Estudiante de Ingeniería de Software y Sistemas Computacionales",
    description:
      "Desarrollador front-end apasionado por crear interfaces modernas, accesibles y responsivas. " +
      "Especializado en React.js, Vite y Tailwind CSS, construyo SPAs y PWAs que integran APIs y priorizan una experiencia de usuario intuitiva. " +
      "Enfoque en código limpio, arquitectura por componentes y buenas prácticas de desarrollo web, " +
      "con compromiso constante por aprender y resolver problemas de forma creativa.",
  },

  about: {
    interests: [
      "Mi enfoque principal está en el desarrollo web Front-End: arquitectura limpia de componentes, diseño responsivo y lógica de programación aplicada. Disfruto transformar requerimientos en interfaces intuitivas, integrando APIs, gestionando estado y construyendo SPAs/PWAs con React, Vite y Tailwind CSS. También me interesa la automatización, la optimización de flujos de información y el trabajo en equipos ágiles, donde aporto organización, documentación y seguimiento de tareas.",
    ],
    learningAreas: [
      "En el corto plazo, busco profundizar en el desarrollo Back-End con Node.js y Express, la gestión y optimización de bases de datos relacionales y no relacionales como PostgreSQL y Supabase, y las buenas prácticas de pruebas, seguridad y despliegue para construir aplicaciones completas y escalables.",
    ],
  },

  skills: [
    "React.js",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "React Router",
    "Consumo de APIs REST",
    "Arquitectura SPA / PWA",
    "Git & GitHub",
    "Vite",
    "NPM (Node Package Manager)",
    "Lógica de Programación",
    "Bases de Datos (SQL & NoSQL)",
    "Despliegue en Vercel",
    "Visual Studio Code (VS Code)",
    "Metodologías Ágiles (Scrum)",
  ],

  projects: [
    {
      title: "PitLane | Calendario centralizado de automovilismo",
      description:
        "Plataforma unificada que centraliza calendarios, resultados y clasificaciones de las 7 categorías principales del automovilismo (F1, F2, F3, IndyCar, NASCAR, WEC y MotoGP). " +
        "Incluye detección de la próxima carrera con countdown en vivo, autenticación de usuarios y clasificaciones premium.",
      tags: ["React.js", "Vite", "Tailwind CSS", "React Router", "API REST"],
      images: [pitLaneImg],
      imageFit: "contain",
      link: "https://pit-lane-spa.vercel.app",
    },
    {
      title: "SafeNet | Diagnóstico de Seguridad Digital",
      description:
        "Plataforma web para evaluar y concientizar sobre seguridad digital. " +
        "Realiza diagnósticos interactivos y proporciona recomendaciones personalizadas para mejorar la protección en línea.",
      tags: ["React.js", "Tailwind CSS", "JavaScript"],
      images: [safenetImg],
      link: "https://jormartinez03.github.io/SAFENET/",
    },
    {
      title: "ElicitApp | Simulador de ingeniería de requerimientos",
      description:
        "Plataforma interactiva diseñada para simular entornos reales de elicitación de requerimientos. Permite al usuario actuar como analista de sistemas a través de casos de estudio como gestión de inventarios, apps de delivery y plataformas escolares.",
      tags: ["React.js", "Vite", "Tailwind CSS", "Cohere AI SDK", "JavaScript"],
      images: [elicitAppImg],
      link: "https://elicit-app.vercel.app/",
    },
    {
      title: "Clones Educativos",
      description:
        "Colección de proyectos recreativos con fines educativos: clon funcional de Spotify para explorar conceptos de reproducción musical.",
      tags: ["React.js", "Tailwind CSS", "JavaScript", "API REST"],
      images: [
        "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&h=400&fit=crop",
      ],
      link: "https://music-app-clone-tau.vercel.app/",
    },
    {
      title: "SCRUMVERSO | Metodologías Ágiles",
      description:
        "Espacio colaborativo e informativo diseñado para desmitificar y profundizar en los marcos de trabajo ágiles y tradicionales (Scrum, Kanban, XP y Cascada), impulsando la eficiencia y la calidad en la ingeniería de software.",
      tags: ["HTML5 & CSS3", "JavaScript"],
      images: [scrumversoImg],
      link: "https://jormartinez03.github.io/SCRUMVERSO/",
    },
  ],

  spaProject: {
    title: "PitLane",
    problem:
      "La dispersión y falta de centralización de los horarios, resultados y clasificaciones de las 7 categorías principales del automovilismo (F1, F2, F3, IndyCar, NASCAR, WEC y MotoGP), dificultando el seguimiento continuo para aficionados y la gestión de audiencias para creadores de contenido.",
    target:
      "Entusiastas y aficionados del deporte motor de las 7 categorías (F1, F2, F3, IndyCar, NASCAR, WEC, MotoGP), creadores de contenido especializados y marcas que buscan pautar en el sector de automovilismo.",
    features: [
      "Calendario web interactivo con 115 carreras reales de la temporada 2026, cubriendo 7 categorías: F1, F2, F3, IndyCar, NASCAR, WEC y MotoGP.",
      "Arquitectura SPA desacoplada en 3 capas (datos, lógica y presentación) con React 19, Vite 8, Tailwind CSS v4 y React Router.",
      "Detección dinámica de la próxima carrera con countdown en vivo y estados past/next/upcoming calculados a partir de la fecha del sistema.",
      "Sistema de autenticación con registro, login y muro de pago (paywall) para acceder a clasificaciones premium.",
      "Diseño responsivo de 1 a 4 columnas con animaciones hover, skeleton de carga y estética oscura inspirada en F1.",
    ],
    status:
      "Plataforma SPA/PWA finalizada y desplegada en Vercel (pit-lane-spa.vercel.app) con cobertura multicategoría en tiempo real para 7 series (F!, F2, F3, Nascar, Indicar, WEC y MotoGP). Cuenta con integraciones de APIs en vivo (Jolpica F1, OpenF1 y ESPN/NASCAR Feeds), muros de pago interactivos con efecto blur, gestión completa de usuarios (Gratuito, Premium y Administrador) y una interfaz responsiva. El proyecto ha cumplido al 100% con las historias de usuario de su baklog bajo estándares IEEE 830 y metodología Scrum.",
  },

  contact: {
    email: "jorge.martinezmld@gmail.com",
    github: "https://github.com/JorMartinez03",
    linkedin:
      "https://www.linkedin.com/in/jorge-armando-martinez-maldonado-0482913a9/",
  },
};

export default portfolioData;
