/**
 * Todo el copy del sitio. Los textos marcados con TODO vienen del
 * placeholder del diseño (Figma: "Slide 16:9 - 7") y hay que reemplazarlos.
 */

export const cover = {
  label: "PORTFOLIO",
  name: "Simón Nosovitzky",
  credit: ["Universidad Torcuato Di Tella", "Arquitectura", "2026"],
};

export const index = {
  title: "00. Índice",
  items: [
    { name: "01. Sobre mí", link: "#sobre-mi" },
    { name: "02. Proyectos", link: "#proyectos" },
    { name: "03. Selección", link: "#selected" }
  ]
  
};

export const about = {
  title: "01. Sobre mí",
  bio: "Soy un estudiante de arquitectura de primer año en la Universidad Torcuato Di Tella. Me interesa el diseño de espacios, de interiores, web y 3D, y la música.",
  columns: [
    {
      groups: [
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
    },
    {
      groups: [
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
    },
  ],
  languages: {
    heading: "Idiomas",
    items: [{ text: "Español" }, { text: "Inglés - Cambridge Certificate (C1, Advanced)" }],
  },
};

export const projects = {
  // TODO: el diseño trae el placeholder "Nombre" — reemplazar por el proyecto real.
  title: "02. Proyectos",
  name: "Nombre",
  year: "Año",
  // TODO: descripción real del proyecto (el diseño usa Lorem ipsum).
  description: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.",
    "Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque.",
  ],
};

export const selected = {
  title: "03. Seleccionados",
  entries: [
    {
      eyebrow: "Blender - proyecto 2025",
      title: "Dead Silence .",
      images: [
        { src: "/projects/dead-silence-sculpt.png", caption: "Sculpt" },
        { src: "/projects/dead-silence-zombie.png", caption: "Zombie_avg.001" },
      ],
      body: [
        "Durante el ciclo escolar de 2025 en ORT, en la especialidad de TIC, participé de un proyecto llamado Dead Silence, un juego de supervivencia y sigilo, diseñando diversos enemigos y variantes de zombis, como también objetos interactuables y todos los sonidos dentro de este.",
        "El proyecto fue seleccionado este año para participar de la TIC Experience, una exposición que reune a proyectos destacados del año anterior.",
      ],
      link: { label: "Link al repositorio", href: "#" }, // TODO: URL del repositorio.
    },
    {
      eyebrow: "Figma - proyecto 2026",
      title: "ChangüitApp",
      icon: "/projects/changuitapp-icon.png",
      subtitle: "Trabajá facil, cerca y rápido",
      body: [
        "Mi proyecto de 2026 consistió en dos aplicaciones que conectan empleadores que quieren delegar tareas simples que les consumen tiempo con trabajadores jóvenes que buscan una manera rápida de generar capital.",
        "Mi trabajo fue hacer el diseño de todas las pantallas, idear las funcionalidades de las aplicaciones y crear los elementos vectoriales animados vistos a lo largo de esta.",
      ],
    },
  ],
  meta: {
    title: "Simón Nosovitzky — Portfolio",
    description:
      "Portfolio de arquitectura de Simón Nosovitzky, estudiante de la Universidad Torcuato Di Tella.",
  },
};
