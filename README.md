# Portafolio — Simón Nosovitzky

Implementación en **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4** del frame
`Slide 16:9 - 7` del archivo de Figma
[`Portfolio`](https://www.figma.com/design/cTBbXxakPbWvIlDrTtEnbo/Portfolio?node-id=29-2).

## Correr el proyecto

Node ≥ 20 (en esta máquina: `nvm use 22`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Dónde tocar el contenido

Todo el texto está en **`lib/content.ts`**: cover, índice, sobre mí, proyectos y
seleccionados. Los campos marcados con `TODO` son los que el Figma dejó como
placeholder y hay que completar con material real:

- `projects.name` → el diseño dice **“Nombre”**.
- `projects.year` → dice **“Año”**.
- `projects.description` → Lorem ipsum.
- `about` → falta la foto (la caja punteada del diseño).
- `selected.entries[0].link.href` → URL del repositorio de Dead Silence.

## Estructura

```
app/
  layout.tsx      fuente Inter (normal + itálica) y metadata
  globals.css     tokens de color y escala tipográfica, .shell, .grain
  page.tsx        composición: Cover → Index → About → Projects → Selected
components/
  Cover.tsx       bloques de color + nombre + crédito académico
  Index.tsx       00. Índice
  About.tsx       01. Sobre mí (caja de foto, bio y datos en dos columnas)
  Projects.tsx    02. Proyectos (plantilla con imagen y descripción)
  Selected.tsx    03. Seleccionados (Dead Silence y ChangüitApp)
lib/content.ts    todo el copy
public/projects/  imágenes extraídas del render de Figma
```

## Fidelidad

- Contenedor de **1690 px** con márgenes de **104 px**, igual que el frame.
- Escala tipográfica derivada del Figma (nombre 60 px, títulos de sección 50 px,
  títulos de proyecto ≈115 px, cuerpo 20 px) con `clamp()` para que baje en pantallas chicas.
- Posiciones verticales verificadas contra el render del frame: las secciones caen
  dentro de ±10 px de su coordenada original.
- El diseño es una pieza editorial con mucho aire (el frame mide 1690 × 6888).
  En pantallas bajas el ritmo se reduce con los mismos `clamp()`, y debajo de `lg`
  las columnas se apilan.

## Decisiones

- Los bloques del cover son degradés CSS con un grano SVG sutil: en Figma son
  imágenes texturadas, no gradientes vectoriales.
- La caja de la foto es un borde punteado (`border-dashed`), tal como el diseño.
- Los párrafos de ChangüitApp van subrayados porque así están en el render de Figma.
- “Trabajá facil, cerca y rápido” se copió tal cual del diseño (sin tilde en “facil”).
