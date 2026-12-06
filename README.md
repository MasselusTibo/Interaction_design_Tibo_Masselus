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

## Interacties

1. **Taak afvinken** (Overzicht, Weekdoelen, `GoalsCard.tsx`): het vakje drukt in, het vinkje tekent zichzelf, de taak wordt van links naar rechts doorgestreept en de voortgangsbalk schuift op. Nieuwe taken toevoegen kan ook. Alles wordt bewaard in `localStorage`.
2. **Grafiek week / semester** (Overzicht, Studietijd, `StudyTimeCard.tsx`): bij een wissel groeien de balken van de custom SVG één voor één vanaf de x-as.

Extra: deadlines filteren (rijen faden in en uit of schuiven naar hun nieuwe plek) en vakken openklappen (native `<details>`).

## Nieuwe CSS features

1. **Container queries** (`overview.css`): het raster van het Overzicht kijkt naar de breedte van de inhoud (`@container screen`), niet naar het venster. De deadline-rijen kijken naar de breedte van hun eigen lijst (`@container deadlines`).
2. **`:has()`** (`ui.css`, `shell.css`, `overview.css`): chips, taken en de thema-schakelaar krijgen hun stijl van de verborgen native radio button of checkbox in de label, zonder extra classes uit React.

Ook gebruikt: cascade layers, `light-dark()`, `@starting-style`, `popover`, `reading-flow`, media query ranges en logical properties.

## View transitions

- **Wisselen tussen schermen** (`useHashRoute.ts` en `shell.css`): de inhoud faadt en schuift in, de navigatie blijft staan.
- **Deadlines filteren** (`DeadlinesCard.tsx` en `overview.css`): elke rij heeft een eigen `view-transition-name`.

`withViewTransition.ts` start de overgang en slaat ze over bij `prefers-reduced-motion`.

## Afwijkingen van het design

- Deadlines: wat te laat is staat bovenaan, gevolgd door wat eerst moet. In Figma stond de lijst niet op volgorde.
- De kaart met lessen heet "Lesrooster" in plaats van "Vandaag", omdat ze ook de hele week kan tonen.
- Weekdoelen: het invoerveld voor een nieuwe taak staat er altijd, in plaats van achter een knop.
- Grafiek: de oude balken zakken niet eerst weg; enkel de nieuwe groeien.
- Vakken openklappen gebeurt met `<details>` en CSS in plaats van met een view transition.
- Zoekveld en meldingen in de header hebben nog geen functie.
- De andere schermen tonen nog een placeholder.
