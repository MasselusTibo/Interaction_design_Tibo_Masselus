# Studiekompas — student dashboard

Eindopdracht Design & Frontend (Howest MCT). Frontend van het Figma-design, gebouwd met React, TypeScript en Vite.

## Opstarten

Vereist: Node.js 20 of hoger.

```bash
npm install
npm run dev
```

Open daarna http://localhost:5173.

Andere scripts:

- `npm run build`: typecheck + productiebuild in `dist/`
- `npm run preview`: de build lokaal bekijken
- `npm run lint`: oxlint

## Structuur

```
src/
  styles/      reset, design tokens (base + design laag), basisstijlen
  components/  React-componenten
  data/        mock data (apart bestand, gerenderd via componenten)
  hooks/       herbruikbare hooks
```

## Design tokens

`src/styles/tokens.css` volgt de Figma local variables met dezelfde twee lagen:

- **Base tokens** (`--base-*`): het ruwe palet.
- **Design tokens** (`--color-*`): semantische kleuren die naar een base token verwijzen, met een light- en dark-waarde.

Light/dark volgt de instelling van het besturingssysteem (`color-scheme: light dark` + `light-dark()`); in de app kan je dit overschrijven.

## Interacties, CSS features en view transition

_Wordt aangevuld tijdens de ontwikkeling._

## Afwijkingen van het design

_Wordt aangevuld tijdens de ontwikkeling._
