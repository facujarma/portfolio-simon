# Portafolio — Simón Nosovitzky

Sitio en **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, armado a partir del
frame `Slide 16:9 - 8` del archivo de Figma
[`Portfolio`](https://www.figma.com/design/cTBbXxakPbWvIlDrTtEnbo/Portfolio?node-id=178-5).

## Correr el proyecto

Node ≥ 20 (en esta máquina: `nvm use 22`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Secciones

| Sección | Componente | Fondo |
| --- | --- | --- |
| Portada | `Cover.tsx` | blanco |
| 00. Índice | `IndexSection.tsx` | crema |
| 01. Sobre mí | `About.tsx` | blanco |
| 02. Proyectos | `Projects.tsx` | blanco |
| 03. Proyectos en equipo | `TeamProjects.tsx` | negro |
| 04. Extras | `Extras.tsx` | crema |
| Contacto | `Footer.tsx` | negro |

Los proyectos van apilados y alternados: el primero con la descripción a la derecha,
el segundo con la descripción a la izquierda y la imagen sobre el margen derecho.

## Sistema de estilos

Todo vive en `app/globals.css`:

- **Colores**: `ink` (negro), `paper`, `cream`, `sand` (salmón), `mist` (gris azulado), `rule`.
  Los dos acentos son los mismos de los bloques de la portada.
- **Tipografía**: `text-display` (\~4.75rem máx), `text-heading`, `text-subhead`, `text-body`, `text-small`.
- **Ritmo**: la clase `.section` define el padding vertical (5rem / 7rem) en un solo lugar.
- **Contenedor**: `.shell` (máx. 90rem, márgenes 1.5 → 5rem según el ancho).

No hay valores atados a un ancho de frame: la página se compone con la escala y el
contenedor, así que se adapta sin recetas de `vw`.

## Contenido

Todo el copy está en **`lib/content.ts`**. Los campos con `TODO` son placeholders del Figma:

- `projects.items` → el diseño dice **“Nombre”**, **“Año”** y Lorem ipsum.
- `about.photo` → la foto de Sobre mí (`public/simon.jpg`); reemplazala por una versión final si cambia.
- `team.entries[0].link.href` → URL del repositorio de Dead Silence.
- `footer.contacts` → Instagram apunta a un perfil de ejemplo.

El texto de “Trabajá facil, cerca y rápido”, “Mas epecíficamente” y “Contactame” se copió
tal cual del Figma, sin corregir tildes ni ortografía.

## Estructura

```
app/
  layout.tsx      fuente Inter y metadata
  globals.css     tokens, .shell, .section, .heading, .eyebrow
  page.tsx        orden de las secciones
components/
  Cover.tsx       nombre + bloques de color + crédito
  IndexSection.tsx
  About.tsx       foto, bio y datos en dos columnas
  Projects.tsx    proyectos apilados y alternados
  TeamProjects.tsx
  Extras.tsx
  Footer.tsx
lib/content.ts    copy
public/projects/  ícono de ChangüitApp (y renders de Dead Silence, hoy sin usar)
```
