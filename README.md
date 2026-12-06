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
  components/  gedeelde React-componenten (app-shell en UI)
  screens/     één map per scherm, met eigen componenten en CSS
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

Extra:

- **Deadlines filteren** (Overzicht): rijen faden in en uit of schuiven naar hun nieuwe plek.
- **Vakken openklappen** (Overzicht): native `<details>`.
- **Agenda** (`screens/agenda/`): wisselen tussen dag, week en maand, en bladeren door de weken. Een les in de weekweergave opent haar details in een native `popover`.
- **Vakken** (`screens/courses/`): filteren en sorteren, waarbij de kaarten naar hun nieuwe plek schuiven. "Open vak" opent een native `<dialog>` via `command` en `commandfor`, zonder JavaScript.
- **Deadlines** (`screens/deadlines/`): filteren op status en vak, en sorteren op datum, vak of gewicht. Een deadline klapt open met native `<details>`; stappen afvinken doet de voortgangsbalk meegroeien en wordt bewaard.

## Nieuwe CSS features

1. **Container queries** (`overview.css`, `agenda.css`, `deadlines.css`): het raster van een scherm kijkt naar de breedte van de inhoud (`@container screen`), niet naar het venster. De deadline-rijen kijken naar de breedte van hun eigen lijst (`@container deadlines`).
2. **`:has()`** (`ui.css`, `shell.css`, `overview.css`, `agenda.css`): chips, taken, de dagkiezer en de thema-schakelaar krijgen hun stijl van de verborgen native radio button of checkbox in de label, zonder extra classes uit React.

Ook gebruikt: customizable select (`appearance: base-select`, `Select.tsx`), cascade layers, `light-dark()`, `@starting-style`, `popover`, anchor positioning (details van een les), scroll snapping (weekweergave op mobiel), `reading-flow`, media query ranges en logical properties.

## View transitions

- **Wisselen tussen schermen** (`useHashRoute.ts` en `shell.css`): de inhoud faadt en schuift in, de navigatie blijft staan.
- **Deadlines filteren of sorteren** (`DeadlinesCard.tsx`, `DeadlinesScreen.tsx`) en **vakken filteren of sorteren** (`CoursesScreen.tsx`): elk item heeft een eigen `view-transition-name` (`.filter-item` in `ui.css`).
- **Bladeren in de agenda** (`AgendaScreen.tsx` en `agenda.css`): de kalender schuift naar links als je vooruit gaat in de tijd, en naar rechts als je teruggaat.

`withViewTransition.ts` start de overgang en slaat ze over bij `prefers-reduced-motion`.

## Afwijkingen van het design

- Deadlines: wat te laat is staat bovenaan, gevolgd door wat eerst moet. In Figma stond de lijst niet op volgorde.
- De kaart met lessen heet "Lesrooster" in plaats van "Vandaag", omdat ze ook de hele week kan tonen.
- Weekdoelen: het invoerveld voor een nieuwe taak staat er altijd, in plaats van achter een knop.
- Grafiek: de oude balken zakken niet eerst weg; enkel de nieuwe groeien.
- Vakken openklappen gebeurt met `<details>` en CSS in plaats van met een view transition.
- Agenda, mobiel: ook hier staan knoppen voor vorige/volgende week en "Vandaag". In Figma kon je op mobiel niet naar een andere week.
- Agenda: de maandweergave en de details van een les zijn niet uitgewerkt in Figma, en dus in dezelfde stijl bijgemaakt.
- Agenda: vaknamen lopen over twee regels in plaats van afgekapt te worden, en boven de titel staat de datum van vandaag in plaats van de week (die staat al naast de knoppen).
- Agenda: buiten deze week is het rooster een herhaling van deze week, over 13 lesweken.
- Vakken: de volgende les wordt berekend uit het rooster, en de kaarten staan echt op die volgorde. Daardoor wijken de volgorde en de les van Frontend Development af van Figma.
- Vakken: het venster achter "Open vak" was niet uitgewerkt in Figma, en is in dezelfde stijl bijgemaakt.
- Deadlines: wat er verschijnt als je een deadline openklapt (uitleg en stappen) was niet uitgewerkt in Figma. Op mobiel staan daar ook het soort opdracht en het gewicht.
- Deadlines: de kalender vult de breedte van de kaart en toont ook op mobiel de weeknummers en totalen.
- Deadlines: "Schetsen dataverhaal" is 1 dag op voorhand ingediend; in Figma stond "op de dag zelf", wat niet klopte met de datums.
- Zoekveld en meldingen in de header hebben nog geen functie.
- De andere schermen tonen nog een placeholder.
