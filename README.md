# Portafolio — Jorge Armando Martínez Maldonado

Sitio web personal para presentar proyectos, habilidades y experiencia como desarrollador front-end. Construido con **React 19**, **Vite 8** y **Tailwind CSS v4**, con una arquitectura de componentes desacoplada, diseño responsivo y una interfaz oscura con acentos cian.

**Sitio en vivo:** [portafolio-jorge-martinez.vercel.app](https://portafolio-jorge-martinez.vercel.app)

## Características

- Diseño oscuro moderno y completamente responsivo.
- Tipografía editorial con **Space Grotesk**, **Inter** y **JetBrains Mono**.
- Navegación fija con barra de progreso de lectura y menú móvil.
- Animaciones de aparición al hacer scroll, respetando `prefers-reduced-motion`.
- Tarjetas de proyectos con tamaños uniformes, imágenes y enlaces a cada despliegue.
- Sección destacada de **Clubs UNID** con problemática, público, características, equipo y enlaces.
- Contacto directo por correo y redes sociales (GitHub, LinkedIn e Instagram).
- Datos centralizados en un solo archivo para facilitar el mantenimiento.

## Tecnologías

- **React 19** — Biblioteca de UI basada en componentes
- **Vite 8** — Bundler y servidor de desarrollo con HMR
- **Tailwind CSS v4** — Estilos utility-first y tema personalizado
- **PostCSS** — Procesamiento de estilos
- **ESLint** — Análisis estático y buenas prácticas
- **Google Fonts** — Space Grotesk, Inter y JetBrains Mono

## Estructura del proyecto

```
src/
├── assets/                  Imágenes y recursos estáticos
├── components/
│   ├── Navbar.jsx           Navegación fija con progreso y menú móvil
│   ├── Hero.jsx             Portada con presentación, foto y estadísticas
│   ├── About.jsx            Perfil, aprendizaje y habilidades agrupadas
│   ├── Projects.jsx         Grid uniforme de proyectos con enlaces
│   ├── SpaProject.jsx       Detalle del proyecto destacado Clubs UNID
│   ├── Contact.jsx          Correo y redes sociales
│   ├── Footer.jsx           Pie de página con enlaces sociales
│   ├── Reveal.jsx           Animaciones de aparición al hacer scroll
│   └── SectionLabel.jsx     Etiqueta reutilizable de sección
├── portfolioData.js         Datos centralizados del portafolio
├── App.jsx                  Componente raíz
├── main.jsx                 Punto de entrada
└── index.css                Tema, tipografía y estilos globales
```

## Proyectos

| Proyecto | Descripción | Enlaces |
|----------|-------------|---------|
| **Clubs UNID** (destacado) | Plataforma colaborativa para la gestión de clubes, convocatorias, actividades y asistencias en UNID Campeche | [Sitio](https://clubsunid.com.mx) · [Repositorio](https://github.com/angelpeceromtzz-sudo/clubes-unid) |
| **PitLane** | Calendario y clasificaciones de 7 categorías de automovilismo | [Enlace](https://pit-lane-spa.vercel.app/) |
| **SafeNet** | Plataforma de diagnóstico de seguridad digital | [Enlace](https://jormartinez03.github.io/SAFENET/) |
| **ElicitApp** | Simulador de ingeniería de requerimientos con IA | [Enlace](https://elicit-app.vercel.app/) |
| **Clon de Spotify** | Clon funcional con fines educativos | [Enlace](https://music-app-clone-tau.vercel.app/) |
| **SCRUMVERSO** | Espacio informativo sobre metodologías ágiles | [Enlace](https://jormartinez03.github.io/SCRUMVERSO/) |

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con HMR
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview

# Análisis de código
npm run lint
```

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Vista previa del build de producción |
| `npm run lint` | Análisis de código con ESLint |

## Contacto

- **Email:** jorge.martinezmld@gmail.com
- **GitHub:** [JorMartinez03](https://github.com/JorMartinez03)
- **LinkedIn:** [Jorge Armando Martínez Maldonado](https://www.linkedin.com/in/jorge-armando-martinez-maldonado-0482913a9/)
- **Instagram:** [@jorge.martzz](https://www.instagram.com/jorge.martzz/)
