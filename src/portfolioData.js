import safenetImg from "./assets/Safenet1.png";
import scrumversoImg from "./assets/Scrumverso.webp";
import elicitAppImg from "./assets/ElicitApp.svg";
import pitLaneImg from "./assets/PitLane.jpg";
import angelImg from "./assets/angel.png";
import gustavoImg from "./assets/gustavo.png";
import jorgeImg from "./assets/Perfil.png";
import lobounidLogo from "./assets/lobounid-logo.png";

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
    title: "Clubs UNID",
    logo: lobounidLogo,
    problem:
      "La gestión de clubes, convocatorias y actividades universitarias en UNID Campeche estaba dispersa entre procesos manuales y herramientas aisladas. Alumnos, presidentes de club y áreas administrativas no contaban con un punto único para postularse, dar seguimiento a inscripciones, registrar asistencias y mantenerse informados.",
    target:
      "Comunidad universitaria de UNID Campeche: alumnos que buscan integrarse a clubes y actividades, presidentes y encargados de club, Coordinación VIVE, Rectoría y administración institucional.",
    features: [
      "Postulación en línea con formularios dinámicos, generación automática de bloques de evaluación y gestión de ofertas de ingreso por parte de los presidentes de club.",
      "Paneles por rol (alumno, presidente, encargado, Coordinación VIVE, Rectoría y administración) con permisos, flujos de aprobación y validaciones en el backend.",
      "Módulo de actividades y MEGAMISIONES con ediciones, formularios configurables, inscripciones para alumnos e invitados, aportaciones y cartas de regalo.",
      "Pase de lista con QR y código de ocho caracteres, notificaciones en la aplicación y notificaciones nativas del navegador.",
      "Mural digital y calendario académico con noticias, eventos y fechas institucionales, además de autenticación con cuenta institucional Microsoft (Azure MSAL).",
      "Arquitectura SPA responsiva con React 19, Vite 8, Tailwind CSS 4 y React Router 7; API REST con Express y PostgreSQL, imágenes en Cloudinary y despliegue en Vercel, Render y Supabase.",
    ],
    status:
      "Proyecto colaborativo en desarrollo activo y desplegado en clubsunid.com.mx. Integra frontend SPA, backend con API REST, base de datos PostgreSQL, autenticación institucional y módulos de clubes, actividades, mural y calendario, con migraciones documentadas y pruebas de integración.",
    team: [
      {
        name: "Ángel",
        role: "Project Lead, Product Owner, Tech Lead y Full Stack Developer",
        description:
          "Dirección del proyecto, ingeniería de requisitos, arquitectura, decisiones técnicas, comunicación con beneficiarios y desarrollo.",
        photo: angelImg,
      },
      {
        name: "Jorge",
        role: "Scrum Master, Coordinador Operativo y Developer",
        description:
          "Organización de Sprints, seguimiento de tareas, coordinación interna, documentación del desarrollo y programación.",
        photo: jorgeImg,
      },
      {
        name: "Gustavo",
        role: "QA Lead, Software Tester y Developer",
        description:
          "Planificación y ejecución de pruebas, control de calidad, registro de defectos y programación.",
        photo: gustavoImg,
      },
    ],
    link: "https://clubsunid.com.mx",
    repo: "https://github.com/angelpeceromtzz-sudo/clubes-unid",
  },

  contact: {
    email: "jorge.martinezmld@gmail.com",
    github: "https://github.com/JorMartinez03",
    linkedin:
      "https://www.linkedin.com/in/jorge-armando-martinez-maldonado-0482913a9/",
    instagram: "https://www.instagram.com/jorge.martzz/",
  },
};

export default portfolioData;
