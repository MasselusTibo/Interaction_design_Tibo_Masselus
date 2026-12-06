import type {
  AveragePoint,
  Course,
  Deadline,
  DeadlineStatus,
  Exam,
  FinalResult,
  Lesson,
  Message,
  ScreenId,
  ScreenMeta,
  Settings,
  Student,
  StudyPeriod,
  StudySeries,
  Task,
  YearCredits,
} from '../types'
import { addDays, capitalize, formatLongDate, formatNumber, isSameDay, isSameWeek, pluralize } from '../utils/format'

// Alle mock data van het dashboard zit in dit bestand en wordt via React-componenten gerenderd.

/** Vast "nu", zodat de mock data altijd klopt: maandag 16 november 2026, 09:45. */
export const NOW = '2026-11-16T09:45'
export const lessonWeek = 9

export const student: Student = {
  firstName: 'Noor',
  lastName: 'Peeters',
  email: 'noor.peeters@student.example.be',
  program: 'MCT jr 2 · + 2 vakken jr 1',
  track: 'Bachelor MCT · individueel traject',
}

export const deadlines: Deadline[] = [
  {
    id: 'lab-6',
    title: 'Lab 6: data ophalen met fetch()',
    course: 'Backend Development',
    year: 1,
    due: '2026-11-14T23:59',
    status: 'late',
    kind: 'Labo-opdracht',
    weight: 10,
    group: 'Individueel',
    submission: 'Indienen via Leho',
    description: 'Haal gegevens op uit een API en toon duidelijke foutmeldingen.',
    steps: [
      { label: 'Endpoint testen', done: true },
      { label: 'Data ophalen', done: true },
      { label: 'Lijst tonen', done: true },
      { label: 'Fouten afhandelen', done: false },
    ],
    resubmitUntil: '2026-11-21',
  },
  {
    id: 'portfolio',
    title: 'Portfolio: responsive landingpage',
    course: 'Frontend Development',
    year: 2,
    due: '2026-11-18T23:59',
    status: 'todo',
    kind: 'Project',
    weight: 30,
    group: 'Individueel',
    submission: 'GitHub-link op Leho',
    description: 'Bouw de landingpage van je portfolio, van mobiel tot desktop.',
    steps: [
      { label: 'Schets maken', done: true },
      { label: 'HTML-structuur', done: true },
      { label: 'Design tokens', done: true },
      { label: 'Mobiele layout', done: true },
      { label: 'Desktop layout', done: true },
      { label: 'Dark theme', done: false },
      { label: 'Toegankelijkheid nakijken', done: false },
      { label: 'README schrijven', done: false },
    ],
  },
  {
    id: 'wireframes',
    title: 'Wireframes student dashboard',
    course: 'UX Design',
    year: 2,
    due: '2026-11-20T12:00',
    status: 'todo',
    kind: 'Opdracht',
    weight: 15,
    group: 'Groep van 3',
    submission: 'Figma-link op Leho',
    description: 'Werk de belangrijkste schermen uit in lage detailgraad.',
    steps: [
      { label: 'Schermen verdelen', done: true },
      { label: 'Wireframes tekenen', done: false },
      { label: 'Samen overlopen', done: false },
    ],
  },
  {
    id: 'quiz-5',
    title: 'Quiz hoofdstuk 5: kleur & schaal',
    course: 'Data Visualisation',
    year: 2,
    due: '2026-11-24T10:00',
    status: 'todo',
    kind: 'Quiz',
    weight: 5,
    group: 'Individueel',
    submission: 'Op Leho · 20 vragen · 30 min',
    description: 'Je kan de quiz één keer maken. Het cursusmateriaal mag je gebruiken.',
  },
  {
    id: 'er-diagram',
    title: 'ER-diagram herwerken',
    course: 'Databases',
    year: 1,
    due: '2026-11-27T23:59',
    status: 'todo',
    kind: 'Herwerking',
    weight: 10,
    group: 'Individueel',
    submission: 'Indienen via Leho',
    description: 'Verwerk de feedback op je eerste versie.',
    steps: [
      { label: 'Relaties verbeteren', done: false },
      { label: 'Normaliseren tot 3NF', done: false },
    ],
  },
  {
    id: 'reflectie',
    title: 'Reflectie stage-oriëntatie',
    course: 'Professional Skills',
    year: 2,
    due: '2026-11-12T23:59',
    status: 'submitted',
    kind: 'Verslag',
    weight: 10,
    group: 'Individueel',
    submission: 'Feedback: 16/20',
    description: 'Sterke analyse van je eigen leerpunten.',
    submittedOn: '2026-11-11',
  },
  {
    id: 'lab-5',
    title: 'Lab 5: formulieren valideren',
    course: 'Frontend Development',
    year: 2,
    due: '2026-11-10T23:59',
    status: 'submitted',
    kind: 'Labo-opdracht',
    weight: 10,
    group: 'Individueel',
    submission: 'Score: 15/20',
    description: 'Goede foutmeldingen. Let nog op de focus na het verzenden.',
    submittedOn: '2026-11-09',
  },
  {
    id: 'schetsen',
    title: 'Schetsen dataverhaal',
    course: 'Data Visualisation',
    year: 2,
    due: '2026-11-06T17:00',
    status: 'submitted',
    kind: 'Opdracht',
    weight: 5,
    group: 'Groep van 2',
    submission: 'Feedback volgt',
    description: 'Drie schetsen voor jullie dataverhaal.',
    submittedOn: '2026-11-05',
  },
]

/** Deadlines van vorige maand, zichtbaar via "Toon oudere" */
export const olderDeadlines: Deadline[] = [
  {
    id: 'lab-4',
    title: 'Lab 4: CSS grid',
    course: 'Frontend Development',
    year: 2,
    due: '2026-10-30T23:59',
    status: 'submitted',
    kind: 'Labo-opdracht',
    weight: 5,
    group: 'Individueel',
    submission: 'Score: 16/20',
    description: 'Verzorgde layout met duidelijke grid areas.',
    submittedOn: '2026-10-29',
  },
  {
    id: 'interviews',
    title: 'Interviews met gebruikers',
    course: 'UX Design',
    year: 2,
    due: '2026-10-27T12:00',
    status: 'submitted',
    kind: 'Opdracht',
    weight: 10,
    group: 'Groep van 3',
    submission: 'Score: 14/20',
    description: 'Goede open vragen, de conclusie mag concreter.',
    submittedOn: '2026-10-25',
  },
  {
    id: 'sql',
    title: 'SQL-oefeningen: joins',
    course: 'Databases',
    year: 1,
    due: '2026-10-23T23:59',
    status: 'submitted',
    kind: 'Oefening',
    weight: 5,
    group: 'Individueel',
    submission: 'Score: 13/20',
    description: 'Let op het verschil tussen inner en left join.',
    submittedOn: '2026-10-20',
  },
  {
    id: 'pitch',
    title: 'Pitch projectidee',
    course: 'Creative Lab',
    year: 2,
    due: '2026-10-16T09:00',
    status: 'submitted',
    kind: 'Presentatie',
    weight: 10,
    group: 'Groep van 4',
    submission: 'Feedback volgt',
    description: 'Korte voorstelling van jullie projectidee.',
    submittedOn: '2026-10-14',
  },
  {
    id: 'quiz-2',
    title: 'Quiz hoofdstuk 2: grafiektypes',
    course: 'Data Visualisation',
    year: 2,
    due: '2026-10-13T10:00',
    status: 'submitted',
    kind: 'Quiz',
    weight: 5,
    group: 'Individueel',
    submission: 'Score: 13/20',
    description: '13 van de 20 vragen juist.',
    submittedOn: '2026-10-12',
  },
  {
    id: 'lab-3',
    title: 'Lab 3: routes en controllers',
    course: 'Backend Development',
    year: 1,
    due: '2026-10-09T23:59',
    status: 'submitted',
    kind: 'Labo-opdracht',
    weight: 5,
    group: 'Individueel',
    submission: 'Score: 10/20',
    description: 'De routes werken, de validatie ontbreekt nog.',
    submittedOn: '2026-10-06',
  },
]

export const lessons: Lesson[] = [
  { id: 'ma-1', title: 'Data Visualisation', room: 'GKG B.2.105', type: 'les', start: '2026-11-16T08:30', end: '2026-11-16T10:30' },
  { id: 'ma-2', title: 'Frontend Development', room: 'GKG B.3.012', type: 'labo', start: '2026-11-16T10:45', end: '2026-11-16T12:45' },
  { id: 'ma-3', title: 'Backend Development', room: 'MS Teams · jr 1', type: 'online', start: '2026-11-16T13:45', end: '2026-11-16T15:15' },
  { id: 'di-1', title: 'UX Design', room: 'GKG B.1.020', type: 'les', start: '2026-11-17T08:30', end: '2026-11-17T10:30' },
  { id: 'di-2', title: 'Frontend Development', room: 'GKG B.3.012', type: 'labo', start: '2026-11-17T13:45', end: '2026-11-17T16:45' },
  { id: 'wo-1', title: 'Professional Skills', room: 'GKG A.0.105', type: 'les', start: '2026-11-18T10:45', end: '2026-11-18T12:45' },
  { id: 'do-1', title: 'Backend Development', room: 'GKG B.2.204 · jr 1', type: 'les', start: '2026-11-19T08:30', end: '2026-11-19T10:30' },
  { id: 'do-2', title: 'Data Visualisation', room: 'GKG B.3.010', type: 'labo', start: '2026-11-19T10:45', end: '2026-11-19T12:45' },
  { id: 'do-3', title: 'Tussentijdse test UX', room: 'GKG B.0.001', type: 'examen', start: '2026-11-19T14:00', end: '2026-11-19T15:00' },
  { id: 'vr-1', title: 'Creative Lab', room: 'Makerspace', type: 'labo', start: '2026-11-20T09:00', end: '2026-11-20T12:00' },
]

export const exams: Exam[] = [
  { id: 'ex-datavis', course: 'Data Visualisation', room: 'GKG A.0.201', details: 'schriftelijk', start: '2027-01-08T09:00', end: '2027-01-08T12:00' },
  { id: 'ex-frontend', course: 'Frontend Development', room: 'GKG B.3.012', details: 'project', start: '2027-01-12T13:00', end: '2027-01-12T17:00' },
  { id: 'ex-ux', course: 'UX Design', room: 'GKG B.1.020', details: 'mondeling', start: '2027-01-15T09:00', end: '2027-01-15T10:00' },
  { id: 'ex-backend', course: 'Backend Development', room: 'GKG B.2.204', details: 'jr 1 · herkansing', start: '2027-01-18T09:00', end: '2027-01-18T12:00' },
]

export const firstExam = exams[0]

const LESSON_WEEKS = 13

/** Alles in de agenda: het rooster van deze week herhaald over de 13 lesweken (zonder de test) + de examens. */
export const calendarLessons: Lesson[] = [
  ...Array.from({ length: LESSON_WEEKS }, (_, index) => index + 1).flatMap((week) =>
    week === lessonWeek
      ? lessons
      : lessons
          .filter((lesson) => lesson.type !== 'examen')
          .map((lesson) => ({
            ...lesson,
            id: `${lesson.id}-wk${week}`,
            start: addDays(lesson.start, (week - lessonWeek) * 7),
            end: addDays(lesson.end, (week - lessonWeek) * 7),
          })),
  ),
  ...exams.map(
    ({ id, course, room, start, end }): Lesson => ({ id, title: course, room, type: 'examen', start, end }),
  ),
]

export const initialSettings: Settings = {
  profile: { firstName: student.firstName, lastName: student.lastName, email: student.email },
  isCompact: false,
  startScreen: 'overzicht',
  notifications: ['deadlines', 'messages', 'schedule'],
  weeklyGoal: 15,
  years: [1, 2],
}

const studyWeek: StudySeries['points'] = [
  { label: 'di 10', hours: 2 },
  { label: 'wo 11', hours: 3.5 },
  { label: 'do 12', hours: 1.5 },
  { label: 'vr 13', hours: 0 },
  { label: 'za 14', hours: 1 },
  { label: 'zo 15', hours: 2 },
  { label: 'ma 16', hours: 1, isCurrent: true },
]

export const studiedThisWeek = studyWeek.reduce((sum, point) => sum + point.hours, 0)

/** Gegevens voor de grafiek Studietijd; het weekdoel komt uit de instellingen. */
export const getStudyTime = (weeklyGoal: number): Record<StudyPeriod, StudySeries> => {
  // Op een half uur afgerond
  const dailyGoal = Math.round((weeklyGoal / 7) * 2) / 2
  return {
    week: {
      points: studyWeek,
      goal: dailyGoal,
      goalLabel: `Dagdoel ${formatNumber(dailyGoal)}u`,
      axisMax: 4,
      axisStep: 1,
      summary: `${formatNumber(studiedThisWeek)}u gestudeerd · weekdoel ${weeklyGoal}u (gemiddeld ${formatNumber(dailyGoal)}u per dag)`,
      pastLabel: 'Afgelopen dagen',
      currentLabel: 'Vandaag',
      columnLabel: 'Dag',
    },
    semester: {
      points: [9, 12, 14, 10, 13, 15, 8, 12, 11].map((hours, index) => ({
        label: `wk ${index + 1}`,
        hours,
        isCurrent: index === 8,
      })),
      goal: weeklyGoal,
      goalLabel: `Weekdoel ${weeklyGoal}u`,
      axisMax: Math.max(16, Math.ceil(weeklyGoal / 4) * 4),
      axisStep: 4,
      summary: '104u gestudeerd in 9 weken · gemiddeld 11,6u per week',
      pastLabel: 'Afgelopen weken',
      currentLabel: 'Deze week',
      columnLabel: 'Lesweek',
    },
  }
}

export const PASS_SCORE = 10

export const firstYearResults: FinalResult[] = [
  { course: 'Web Basics', credits: 6, firstAttempt: 14 },
  { course: 'Programming Basics', credits: 6, firstAttempt: 13 },
  { course: 'Design Basics', credits: 4, firstAttempt: 15 },
  { course: 'User Interface Design', credits: 6, firstAttempt: 14 },
  { course: 'Digital Media', credits: 8, firstAttempt: 12 },
  { course: 'Project 1', credits: 8, firstAttempt: 15 },
  { course: 'IT & Business', credits: 6, firstAttempt: 11 },
  { course: 'Computer Networks', credits: 6, firstAttempt: 9, secondAttempt: 12 },
  { course: 'Backend Development', credits: 6, firstAttempt: 8, resitIn: 'jan' },
  { course: 'Databases', credits: 4, firstAttempt: 9, resitIn: 'jan' },
]

export const hasPassed = ({ firstAttempt, secondAttempt = 0 }: FinalResult) =>
  Math.max(firstAttempt, secondAttempt) >= PASS_SCORE

export const passedResults = firstYearResults.filter(hasPassed)

export const credits = {
  total: 180,
  earned: passedResults.reduce((sum, result) => sum + result.credits, 0),
  enrolled: 44,
}

export const creditsPerYear: YearCredits[] = [
  { year: 1, total: 60, earned: credits.earned, running: 0 },
  { year: 2, total: 60, earned: 0, running: 34 },
  { year: 3, total: 60, earned: 0, running: 0 },
]

export const averageHistory: AveragePoint[] = [
  { label: 'Jr 1 · jan', shortLabel: 'Jr 1 jan', score: 12.8 },
  { label: 'Jr 1 · juni', shortLabel: 'Jr 1 juni', score: 13.6 },
  { label: 'Jr 1 · 2e zit', shortLabel: '2e zit', score: 12.1 },
  { label: 'Jr 2 · tussentijds', shortLabel: 'Jr 2 nu', score: 14.2, isProvisional: true },
]

export const average = { score: 14.2, change: 0.6 }

export const courses: Course[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    credits: 6,
    year: 2,
    semester: 1,
    teacher: 'Dhr. Vandenberghe',
    score: 15,
    progress: 70,
    results: [
      { label: 'Opdracht 1 · Layout', score: 16 },
      { label: 'Opdracht 2 · Components', score: 14 },
      { label: 'Examen (januari)', score: null },
    ],
  },
  {
    id: 'datavis',
    name: 'Data Visualisation',
    credits: 4,
    year: 2,
    semester: 1,
    teacher: 'Mevr. Claeys',
    score: 13,
    progress: 55,
    results: [
      { label: 'Schetsen dataverhaal', score: 13 },
      { label: 'Quiz hoofdstuk 5', score: null },
      { label: 'Examen (januari)', score: null },
    ],
  },
  {
    id: 'ux',
    name: 'UX Design',
    credits: 6,
    year: 2,
    semester: 1,
    teacher: 'Mevr. Maes',
    score: 14,
    progress: 60,
    results: [
      { label: 'Gebruikersonderzoek', score: 14 },
      { label: 'Tussentijdse test', score: null },
      { label: 'Examen (januari)', score: null },
    ],
  },
  {
    id: 'skills',
    name: 'Professional Skills',
    credits: 3,
    year: 2,
    semester: 1,
    teacher: 'Dhr. Desmet',
    score: 16,
    progress: 80,
    results: [
      { label: 'Presentatie', score: 16 },
      { label: 'Reflectie stage-oriëntatie', score: null },
    ],
  },
  {
    id: 'creative',
    name: 'Creative Lab',
    credits: 6,
    year: 2,
    semester: 1,
    teacher: 'Mevr. Verhaeghe',
    score: null,
    progress: 45,
    results: [
      { label: 'Prototype', score: null },
      { label: 'Eindpresentatie (december)', score: null },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    credits: 6,
    year: 1,
    semester: 1,
    teacher: 'Dhr. Lambrecht',
    isResit: true,
    score: 9,
    progress: 40,
    results: [
      { label: 'Eerste zit', score: 8 },
      { label: 'Lab 1 tot 5', score: 10 },
      { label: 'Herkansing (januari)', score: null },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    credits: 4,
    year: 1,
    semester: 1,
    teacher: 'Mevr. Goossens',
    isResit: true,
    selfStudy: '2026-11-18T16:00',
    score: 11,
    progress: 50,
    results: [
      { label: 'Eerste zit', score: 9 },
      { label: 'SQL-oefeningen', score: 13 },
      { label: 'Herkansing (januari)', score: null },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    credits: 6,
    year: 2,
    semester: 2,
    teacher: 'Dhr. Wouters',
    score: null,
    progress: 0,
    results: [],
  },
  {
    id: 'motion',
    name: 'Motion Design',
    credits: 3,
    year: 2,
    semester: 2,
    teacher: 'Mevr. Hermans',
    score: null,
    progress: 0,
    results: [],
  },
]

export const initialTasks: Task[] = [
  { id: 'samenvatten', label: 'Hoofdstuk 4 samenvatten', done: true },
  { id: 'wireframes', label: 'Wireframes uitwerken in Figma', done: false },
  { id: 'lab-6', label: 'Lab 6 opnieuw indienen', done: false },
  { id: 'pomodoro', label: '2 pomodoro’s Backend', done: true },
  { id: 'quiz', label: 'Quiz 5 voorbereiden', done: false },
]

export const messages: Message[] = [
  {
    id: 'feedback',
    sender: 'Leen Maes · UX Design',
    name: 'Leen Maes',
    role: 'Docent UX Design',
    initials: 'LM',
    category: 'teacher',
    subject: 'Feedback op je wireframes staat online',
    sentAt: '2026-11-16T09:12',
    unread: true,
    body: [
      'Hoi Noor,',
      'Ik heb je wireframes voor het studentendashboard bekeken. De structuur is duidelijk en je kiest goed wat er bovenaan staat. Twee dingen om nog naar te kijken:',
      [
        'De deadlines en het lesrooster vragen allebei veel aandacht. Maak er één visueel rustiger.',
        'Op mobiel mis ik nog de navigatie. Werk een bottom bar uit.',
      ],
      'De feedback staat ook als opmerking in Leho. Succes met de laatste versie!',
      'Leen',
    ],
    attachment: { name: 'feedback-wireframes.pdf', size: '1 kB', path: 'bijlagen/feedback-wireframes.pdf' },
  },
  {
    id: 'examenrooster',
    sender: 'Administratie',
    name: 'Administratie',
    role: 'Studentenadministratie MCT',
    initials: 'AD',
    category: 'administration',
    subject: 'Examenrooster januari is gepubliceerd',
    sentAt: '2026-11-15T17:30',
    unread: true,
    body: [
      'Beste student,',
      'Het examenrooster voor januari staat online. Je eerste examen is Data Visualisation, op vrijdag 8 januari om 09:00 in lokaal GKG A.0.201.',
      'Je vindt al je examens in je agenda. Kijk ook je herkansingen uit jaar 1 na. Klopt er iets niet? Laat het ons weten voor 27 november.',
      'De studentenadministratie',
    ],
  },
  {
    id: 'labo',
    sender: 'Dhr. Vandenberghe',
    name: 'Dhr. Vandenberghe',
    role: 'Docent Frontend Development',
    initials: 'JV',
    category: 'teacher',
    subject: 'Labo dinsdag verplaatst naar B.3.010',
    sentAt: '2026-11-15T14:05',
    unread: true,
    body: [
      'Dag iedereen,',
      'Het labo Frontend Development van dinsdag 17 november gaat door in lokaal B.3.010 in plaats van B.3.012. Het uur blijft hetzelfde: 13:45.',
      'Het lokaal in de agenda wordt nog aangepast. Breng de laatste versie van je portfolio mee, dan overlopen we die samen.',
      'Tot dinsdag!',
    ],
  },
  {
    id: 'bib',
    sender: 'Campus Kortrijk',
    name: 'Campus Kortrijk',
    role: 'Bibliotheek en onthaal',
    initials: 'CK',
    category: 'administration',
    subject: 'Bib open tot 22u tijdens de blok',
    sentAt: '2026-11-13T11:20',
    unread: false,
    body: [
      'Beste student,',
      'Tijdens de blok en de examens blijft de bibliotheek op weekdagen open tot 22u. Je hoeft geen plaats te reserveren.',
      'Voor groepswerk kan je een apart lokaal vragen aan het onthaal.',
      'Veel succes met studeren!',
    ],
  },
  {
    id: 'quiz',
    sender: 'Mevr. Claeys',
    name: 'Mevr. Claeys',
    role: 'Docent Data Visualisation',
    initials: 'EC',
    category: 'teacher',
    subject: 'Quiz 5: oefenvragen staan op Leho',
    sentAt: '2026-11-12T16:40',
    unread: false,
    body: [
      'Hallo allemaal,',
      'De oefenvragen voor de quiz over hoofdstuk 5 staan op Leho. De quiz zelf is op dinsdag 24 november. Let vooral op:',
      ['het verschil tussen sequentiële en divergerende kleurschalen;', 'wanneer een as niet op nul hoeft te beginnen.'],
      'Vragen? Stel ze in het labo van donderdag.',
    ],
  },
  {
    id: 'studiebegeleiding',
    sender: 'Studentenvoorzieningen',
    name: 'Studentenvoorzieningen',
    role: 'Studiebegeleiding',
    initials: 'SV',
    category: 'administration',
    subject: 'Studiebegeleiding: inloopmoment woensdag',
    sentAt: '2026-11-11T10:15',
    unread: false,
    body: [
      'Dag Noor,',
      'Op woensdag 18 november is er een inloopmoment studiebegeleiding, van 13:00 tot 15:00 in lokaal GKG A.0.110. Je kan er terecht met vragen over je planning, studiemethode of herkansingen.',
      'Een afspraak maken hoeft niet.',
    ],
  },
  {
    id: 'herkansing',
    sender: 'Dhr. Lambrecht',
    name: 'Dhr. Lambrecht',
    role: 'Docent Backend Development',
    initials: 'PL',
    category: 'teacher',
    subject: 'Herkansing Backend: info en planning',
    sentAt: '2026-11-10T15:00',
    unread: false,
    body: [
      'Dag Noor,',
      'Je herkansing Backend Development is op maandag 18 januari om 09:00, in lokaal GKG B.2.204. Je legt hetzelfde examen af als de studenten van jaar 1.',
      'Ik raad je aan om de labo’s mee te volgen en die op tijd in te dienen. Zo weet je snel waar het nog moeilijk gaat.',
      'Groeten, P. Lambrecht',
    ],
  },
  {
    id: 'er-diagram',
    sender: 'Mevr. Goossens',
    name: 'Mevr. Goossens',
    role: 'Docent Databases',
    initials: 'AG',
    category: 'teacher',
    subject: 'Feedback op je ER-diagram',
    sentAt: '2026-11-08T19:25',
    unread: false,
    body: [
      'Dag Noor,',
      'Je ER-diagram zit goed in elkaar, maar de relatie tussen student en vak klopt nog niet. Dat is een veel-op-veelrelatie, dus je hebt een tussentabel nodig.',
      'Herwerk het diagram en dien het opnieuw in voor 27 november.',
      'Mevr. Goossens',
    ],
  },
]

/* ---------- Afgeleide waarden: berekend, zodat koppen en lijsten altijd overeenkomen ---------- */

export const countDeadlines = (status: DeadlineStatus) =>
  deadlines.filter((deadline) => deadline.status === status).length

export const todaysLessons = lessons.filter((lesson) => isSameDay(NOW, lesson.start))

const FEATURED = ['frontend', 'datavis', 'backend']
const MAX_FEATURED = 3

/** Maximaal drie vakken voor het Overzicht, uit de jaren die je koos in de instellingen */
export const featuredCourses = (years: number[]) => {
  const inYears = courses.filter((course) => years.includes(course.year) && course.score !== null)
  const isFeatured = (course: Course) => FEATURED.includes(course.id)
  return [...inYears.filter(isFeatured), ...inYears.filter((course) => !isFeatured(course))].slice(0, MAX_FEATURED)
}

/** Lessen van een vak die nog moeten beginnen, de eerstvolgende eerst */
export const upcomingLessons = (course: Course) =>
  calendarLessons.filter((lesson) => lesson.title === course.name && lesson.type !== 'examen' && lesson.start > NOW)

export const nextDeadline = deadlines.find((deadline) => deadline.status === 'todo')

const lessonsLeft = todaysLessons.filter((lesson) => lesson.start > NOW).length
const deadlinesThisWeek = deadlines.filter(
  (deadline) => deadline.status === 'todo' && isSameWeek(NOW, deadline.due),
).length

export const screens: Record<ScreenId, ScreenMeta> = {
  overzicht: {
    id: 'overzicht',
    label: 'Overzicht',
    title: capitalize(formatLongDate(NOW)),
    eyebrow: `Lesweek ${lessonWeek} · nog ${pluralize(lessonsLeft, 'les', 'lessen')} vandaag · ${pluralize(deadlinesThisWeek, 'deadline', 'deadlines')} deze week`,
  },
  agenda: {
    id: 'agenda',
    label: 'Agenda',
    title: 'Agenda',
    eyebrow: `Lesweek ${lessonWeek} · ${formatLongDate(NOW)}`,
  },
  vakken: {
    id: 'vakken',
    label: 'Vakken',
    title: 'Vakken',
    eyebrow: `${courses.length} vakken · ${credits.enrolled} SP dit academiejaar · ${courses.filter((course) => course.year === 1).length} uit jaar 1`,
  },
  deadlines: {
    id: 'deadlines',
    label: 'Deadlines',
    title: 'Deadlines',
    eyebrow: `${countDeadlines('todo')} te doen · ${countDeadlines('late')} te laat · ${countDeadlines('submitted')} ingediend`,
  },
  resultaten: {
    id: 'resultaten',
    label: 'Resultaten',
    title: 'Resultaten',
    eyebrow: `${credits.earned} van ${credits.total} SP behaald · gemiddelde 14,2`,
  },
  berichten: {
    id: 'berichten',
    label: 'Berichten',
    title: 'Berichten',
    eyebrow: `${messages.length} berichten`,
  },
  instellingen: {
    id: 'instellingen',
    label: 'Instellingen',
    title: 'Instellingen',
    eyebrow: 'Profiel, weergave en meldingen',
  },
}
