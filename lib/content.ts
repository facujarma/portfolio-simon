/**
 * Copy del sitio. Lo que viene del placeholder del diseño (Figma,
 * "Slide 16:9 - 8") está marcado con TODO para reemplazar por material real.
 */

export const cover = {
  label: "PORTFOLIO",
  name: "Simón Nosovitzky",
  credit: ["Universidad Torcuato Di Tella", "Arquitectura", "2026"],
};

export const index = {
  title: "00. Índice",
  items: [
    { label: "01. Sobre mí", href: "#sobre-mi" },
    { label: "02. Proyectos", href: "#proyectos" },
    { label: "03. Proyectos en equipo", href: "#equipo" },
    { label: "04. Extras", href: "#extras" },
  ],
};

export const about = {
  id: "sobre-mi",
  title: "01. Sobre mí",
  photo: { src: "/simon.jpg", alt: "Simón Nosovitzky" },
  bio: "Soy un estudiante de arquitectura de primer año en la Universidad Torcuato Di Tella. Me interesa el diseño de espacios, de interiores, web y 3D, y la música.",
  columns: [
    [
      {
        heading: "Contacto",
        items: [
          { text: "noso.simon@gmail.com", href: "mailto:noso.simon@gmail.com" },
          { text: "+54 911 6214 0224", href: "tel:+5491162140224" },
        ],
      },
      {
        heading: "Intereses",
        items: [{ text: "Dibujo" }, { text: "Piano" }, { text: "Películas & series" }],
      },
    ],
    [
      {
        heading: "Educación",
        rows: [
          { term: "2021 - 2026", detail: "ORT Belgrano - TIC" },
          { term: "2027 - Presente", detail: "Universidad Torcuato Di Tella" },
        ],
      },
      {
        heading: "Herramientas",
        items: [{ text: "Blender" }, { text: "Figma" }],
      },
    ],
  ],
  languages: {
    heading: "Idiomas",
    items: ["Español", "Inglés - Cambridge Certificate (C1, Advanced)"],
  },
};

export const projects = {
  id: "proyectos",
  title: "02. Proyectos",
  // TODO: reemplazar "Nombre", "Año" y el Lorem ipsum por los proyectos reales.
  items: [
    {
      name: "Nombre",
      year: "Año",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "Nombre",
      year: "Año",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    },
  ],
};

export const team = {
  id: "equipo",
  title: "03. Proyectos en equipo",
  entries: [
    {
      eyebrow: "Blender - proyecto TIC 2025",
      title: "Dead Silence .",
      body: "Durante el ciclo escolar de 2025 en ORT, en la especialidad de TIC, participé de un proyecto llamado Dead Silence, un juego de supervivencia y sigilo, diseñando diversos enemigos y variantes de zombies, como también objetos interactuables y todos los sonidos dentro de este. El proyecto fue seleccionado este año para participar de la TIC Experience, una exposición que reune a proyectos destacados del año anterior.",
      link: { label: "Link al repositorio", href: "#" }, // TODO: URL del repositorio.
    },
    {
      eyebrow: "Figma - proyecto TIC 2026",
      title: "ChangüitApp",
      icon: "/projects/changuitapp-icon.png",
      subtitle: "Trabajá facil, cerca y rápido",
      body: "Mi proyecto de 2026 consistió en dos aplicaciones que conectan empleadores que quieren delegar tareas simples que les consumen tiempo con trabajadores jovenes que buscan una manera rápida de generar capital. Mi trabajo fue hacer el diseño de todas las pantallas, idear las funcionalidades de las aplicaciones, crear los elementos vectoriales animados vistos a lo largo de esta y crear las 8 etapas del Plan de Marketing.",
    },
  ],
};

export const extras = {
  id: "extras",
  title: "04. Extras",
  body: "Toco el piano hace dos años. Mas epecíficamente música clásica. Disfruto de tocar y entender obras de Chopin, Schumann, D. Scarlatti, y muchos otros. También me interesa la composición de obras en el piano, y estoy estudiando con el objetivo de crear este tipo de piezas, comprendiendo qué estoy haciendo desde un punto de vista teórico.",
};

export const footer = {
  lead: "Lo puedo hacer realidad.",
  action: "Contactame",
  contacts: [
    { label: "noso.simon@gmail.com", href: "mailto:noso.simon@gmail.com" },
    { label: "+54 911 6214 0224", href: "tel:+5491162140224" },
    { label: "@simon.noso en Instagram", href: "https://instagram.com/simon.noso" },
  ],
};
