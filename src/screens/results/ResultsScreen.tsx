import { ChartLine, Check, CircleAlert, Target } from 'lucide-react'
import type { Kpi } from '../../components/ui/KpiList'
import { KpiList } from '../../components/ui/KpiList'
import { average, credits, firstYearResults, passedResults } from '../../data/mockData'
import { formatNumber } from '../../utils/format'
import { AverageCard } from './AverageCard'
import { ResultsTable } from './ResultsTable'
import { YearCreditsCard } from './YearCreditsCard'
import './results.css'

const kpis: Kpi[] = [
  {
    label: 'Gemiddelde',
    value: `${formatNumber(average.score)} / 20`,
    note: `+${formatNumber(average.change)} t.o.v. vorig semester`,
    tone: 'info',
    noteTone: 'success',
    icon: ChartLine,
  },
  {
    label: 'Studiepunten',
    value: `${credits.earned} / ${credits.total}`,
    note: `${Math.round((credits.earned / credits.total) * 100)}% van je bachelor`,
    tone: 'brand',
    icon: Target,
  },
  {
    label: 'Geslaagd',
    value: `${passedResults.length} / ${firstYearResults.length}`,
    note: 'vakken uit jaar 1 geslaagd',
    tone: 'success',
    icon: Check,
  },
  {
    label: 'Herkansingen',
    value: String(firstYearResults.length - passedResults.length),
    note: 'beide in januari (jaar 1)',
    tone: 'warning',
    noteTone: 'warning',
    icon: CircleAlert,
  },
]

export function ResultsScreen() {
  return (
    <div className="results">
      <KpiList id="resultaten" items={kpis} />
      <AverageCard />
      <YearCreditsCard />
      <ResultsTable />
    </div>
  )
}
