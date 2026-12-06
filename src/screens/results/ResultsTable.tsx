import { Card } from '../../components/ui/Card'
import { CountUp } from '../../components/ui/CountUp'
import type { BadgeTone } from '../../components/ui/StatusBadge'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { courses, credits, creditsPerYear, firstYearResults, hasPassed, PASS_SCORE } from '../../data/mockData'

interface ResultRow {
  course: string
  credits: number
  first: number | null
  second?: number | string
  isProvisional?: boolean
  status: { tone: BadgeTone; text: string }
}

interface ResultGroup {
  year: number
  label: string
  rows: ResultRow[]
}

const groups: ResultGroup[] = [
  {
    year: 2,
    label: 'Jaar 2 · lopend',
    rows: courses
      .filter((course) => course.year === 2 && course.semester === 1)
      .map((course) => ({
        course: course.name,
        credits: course.credits,
        first: course.score,
        isProvisional: course.score !== null,
        status: { tone: 'info', text: 'Lopend' },
      })),
  },
  {
    year: 1,
    label: `Jaar 1 · ${credits.earned} van ${creditsPerYear[0].total} SP`,
    rows: firstYearResults.map((result) => ({
      course: result.course,
      credits: result.credits,
      first: result.firstAttempt,
      second: result.secondAttempt ?? result.resitIn,
      status: hasPassed(result) ? { tone: 'success', text: 'Geslaagd' } : { tone: 'danger', text: 'Herkansing' },
    })),
  },
]

function Score({ id, value }: { id: string; value?: number | string | null }) {
  return value == null ? <Missing /> : <CountUp id={`resultaten-${id}`}>{String(value)}</CountUp>
}

function Missing() {
  return (
    <>
      <span aria-hidden="true">—</span>
      <span className="visually-hidden">geen</span>
    </>
  )
}

/**
 * Eén tabel voor elk formaat. Op een smalle kaart maakt CSS er een lijst van; `display: flex` op een rij
 * kan de tabel voor schermlezers onherkenbaar maken, daarom staan de rollen er expliciet bij.
 */
export function ResultsTable() {
  return (
    <Card title="Resultaten per vak" className="results__table">
      <table className="results-table" role="table" aria-label="Resultaten per vak">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader">Vak</th>
            <th role="columnheader">Jaar</th>
            <th role="columnheader">SP</th>
            <th role="columnheader">1e zit</th>
            <th role="columnheader">2e zit</th>
            <th role="columnheader">Status</th>
          </tr>
        </thead>
        {groups.map(({ year, label, rows }) => (
          <tbody key={year} role="rowgroup">
            <tr role="row" className="results-table__group">
              <th role="rowheader" colSpan={6}>
                {label}
              </th>
            </tr>
            {rows.map((row) => (
              <tr key={row.course} role="row">
                <th role="rowheader">{row.course}</th>
                <td role="cell" className="results-table__year">
                  {year}
                </td>
                <td role="cell" className="results-table__credits">
                  {row.credits}
                </td>
                <td
                  role="cell"
                  className="results-table__first"
                  data-failed={(row.first !== null && row.first < PASS_SCORE) || undefined}
                >
                  <Score id={`${year}-${row.course}-1e`} value={row.first} />
                  {row.isProvisional && (
                    <>
                      {' '}
                      <span aria-hidden="true">*</span>
                      <span className="visually-hidden">(tussentijds)</span>
                    </>
                  )}
                </td>
                <td
                  role="cell"
                  className="results-table__second"
                  data-score={typeof row.second === 'number' || undefined}
                  data-empty={row.second === undefined || undefined}
                >
                  <Score id={`${year}-${row.course}-2e`} value={row.second} />
                </td>
                <td role="cell" className="results-table__status">
                  <StatusBadge tone={row.status.tone}>{row.status.text}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="results__footnote">* tussentijdse score, telt nog niet als eindcijfer.</p>
    </Card>
  )
}
