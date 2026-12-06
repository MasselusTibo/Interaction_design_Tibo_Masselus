# Studiekompas — student dashboard

Eindopdracht Design & Frontend (Howest MCT). Frontend van het Figma-design, gebouwd met React, TypeScript en Vite.

## Opstarten

Vereist: Node.js 20.19 of hoger (of 22.12 en hoger).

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
- **Resultaten** (`screens/results/`): de lijngrafiek (custom SVG) tekent zichzelf van links naar rechts. De tabel wordt op een smalle kaart een lijst, met enkel CSS.
- **Berichten** (`screens/messages/`): elk bericht heeft een eigen URL. De markering in de lijst glijdt naar het bericht dat je opent. Een antwoord komt omhoog uit het tekstvak en de knop wordt een vinkje. Gelezen/ongelezen en antwoorden worden bewaard (er wordt niets echt verstuurd), en de teller in de navigatie telt mee.
- **Instellingen** (`screens/settings/`): elke wijziging geldt meteen en wordt bewaard. De schakelaars zijn native checkboxes waarvan de knop uitrekt en verschuift. Thema, compacte weergave, startpagina, weekdoel (grafiek en kerncijfer) en de jaren (Mijn vakken) werken echt door in de app. "Afmelden" wist alles wat bewaard is, handig om opnieuw te beginnen.
- **Cijfers en balken in beeld** (`useReveal.ts`, `CountUp.tsx`, `reveal.css`): scores, studiepunten en percentages tellen op vanaf 0, en balken en grafieken lopen vol, pas als ze in beeld komen (`IntersectionObserver`). Dat gebeurt één keer, tot je de pagina herlaadt. Het echte cijfer staat altijd in de HTML, dus schermlezers merken niets van het tellen.
- **Iconen** (`components/ui/icons.css`): elk Lucide-icoon beweegt één keer bij hover of toetsenbordfocus: de bel slingert, de klok draait rond, het vinkje tekent zichzelf, pijlen schuiven in hun richting. Enkel CSS: elk icoon kiest zijn keyframes via een variabele (`--icon-motion`).

## Laden (skeletons)

De mock data is er meteen. Om te tonen hoe de app eruitziet als dat niet zo is, toont elk scherm eerst 2 seconden een skeleton (`LOADING_MS` in `useScreenLoading.ts`).

- Dat gebeurt telkens als je een scherm opent, ook als je terugkomt. Binnen een scherm (filteren, een bericht openen) wordt er niet opnieuw geladen.
- De skeletons (`components/skeleton/`) gebruiken de layout-classes van het echte scherm, zodat de kaarten al op hun plaats staan.
- De glans loopt als één golf over alle balken (`background-attachment: fixed`) en staat stil bij `prefers-reduced-motion`.
- Schermlezers horen "wordt geladen" en "is geladen" via `role="status"`; de balken zelf zijn verborgen.

## Nieuwe CSS features

1. **Container queries** (`overview.css`, `agenda.css`, `deadlines.css`, `results.css`, `messages.css`): het raster van een scherm kijkt naar de breedte van de inhoud (`@container screen`), niet naar het venster. De deadline-rijen kijken naar de breedte van hun eigen lijst (`@container deadlines`), en de resultatentabel wordt een lijst als haar kaart smal is (`@container results-table`).
2. **`:has()`** (`ui.css`, `shell.css`, `overview.css`, `agenda.css`): chips, taken, de dagkiezer en de thema-schakelaar krijgen hun stijl van de verborgen native radio button of checkbox in de label, zonder extra classes uit React.
3. **`@property`** (`reveal.css`): `--count` is geregistreerd als geheel getal, zodat de browser de variabele kan animeren. `counter()` toont de waarde, dus het optellen gebeurt zonder JavaScript.

Ook gebruikt: customizable select (`appearance: base-select`, `Select.tsx`), cascade layers, `light-dark()`, `@starting-style`, `popover`, anchor positioning (details van een les, markering in Berichten), `field-sizing` (tekstvak dat meegroeit), `:user-invalid` (foutstijl pas na het invullen), scroll snapping (weekweergave op mobiel), `reading-flow`, media query ranges en logical properties.

## View transitions

- **Wisselen tussen schermen** (`useHashRoute.ts` en `shell.css`): de inhoud faadt en schuift in, de navigatie blijft staan. Op mobiel schuift alles tussen de twee balken als bij een swipe: naar links als je verder gaat in de navigatie, naar rechts als je teruggaat.
- **Deadlines filteren of sorteren** (`DeadlinesCard.tsx`, `DeadlinesScreen.tsx`) en **vakken filteren of sorteren** (`CoursesScreen.tsx`): elk item heeft een eigen `view-transition-name` (`.filter-item` in `ui.css`).
- **Bladeren in de agenda** (`AgendaScreen.tsx` en `agenda.css`): de kalender schuift naar links als je vooruit gaat in de tijd, en naar rechts als je teruggaat.
- **Data geladen** (`useScreenLoading.ts`): de skeleton vloeit over in de echte inhoud.
- **Een bericht openen** (`useHashRoute.ts` en `messages.css`): het nieuwe bericht schuift in. Op mobiel schuift het in de plaats van de lijst, en terug in de andere richting.

`withViewTransition.ts` start de overgang en slaat ze over bij `prefers-reduced-motion`.

## Afwijkingen van het design

- De skeletons tijdens het laden zijn niet uitgewerkt in Figma.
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
- Resultaten: in Figma stonden maar 3 van de 8 geslaagde vakken uit jaar 1. De 5 andere zijn toegevoegd, zodat 8 / 10 vakken en 50 SP kloppen met de tabel. Ook Creative Lab (nog geen score) staat erbij.
- Resultaten: de tabel heeft ook op desktop een titel, en op mobiel staat bij een tussentijdse score een * in plaats van "(tussentijds)".
- Berichten, mobiel: in Figma was enkel de lijst uitgewerkt. Een bericht opent er op de plaats van de lijst, met een link terug. De lijst toont daar geen gekozen bericht.
- Berichten: de inhoud van de andere berichten en de verstuurde antwoorden zijn bijgemaakt. De bijlage is een echte, kleine pdf, dus de grootte verschilt van Figma.
- Berichten: is het bericht nog ongelezen, dan staat er "Markeer als gelezen" op de knop.
- Instellingen: de vensters achter "Profiel bewerken", "Wachtwoord wijzigen" en "Afmelden" waren niet uitgewerkt in Figma. Er is geen server, dus het wachtwoord wordt niet echt gewijzigd.
- Instellingen: "Gekoppelde agenda (iCal)" is "Agenda downloaden (iCal)" geworden, en downloadt het rooster als `.ics`-bestand.
- Instellingen: de app bestaat enkel in het Nederlands, dus Engels staat uit in de keuzelijst. De keuzes bij Meldingen worden bewaard, maar er worden geen meldingen verstuurd.
- Zoekveld en meldingen in de header hebben geen functie.
