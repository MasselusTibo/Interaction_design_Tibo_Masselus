import { BookOpen, ChartLine, Clock, Target } from 'lucide-react'
import type { Kpi } from '../../components/ui/KpiList'
import { KpiList } from '../../components/ui/KpiList'
import { average, credits, nextDeadline, NOW, studiedThisWeek } from '../../data/mockData'
import { useSettings } from '../../hooks/useSettings'
import { daysBetween, formatNumber, pluralize } from '../../utils/format'

const fixedKpis: Kpi[] = [
  {
    label: 'Volgende deadline',
    value: nextDeadline ? `over ${pluralize(daysBetween(NOW, nextDeadline.due), 'dag', 'dagen')}` : 'geen',
    note: nextDeadline ? `${nextDeadline.title.split(':')[0]} · ${nextDeadline.course}` : 'Alles is ingediend',
    tone: 'warning',
    noteTone: 'warning',
    icon: Clock,
  },
  {
    label: 'Studiepunten',
    value: `${credits.earned} / ${credits.total}`,
    note: `${credits.enrolled} SP opgenomen dit jaar`,
    tone: 'brand',
    icon: Target,
  },
  {
    label: 'Gemiddelde',
    value: `${formatNumber(average.score)} / 20`,
    note: `+${formatNumber(average.change)} t.o.v. vorig semester`,
    tone: 'info',
    noteTone: 'success',
    icon: ChartLine,
  },
]

export function OverviewKpis() {
  const { weeklyGoal } = useSettings()
  const hoursLeft = weeklyGoal - studiedThisWeek
  const studyKpi: Kpi = {
    label: 'Studietijd deze week',
    value: `${formatNumber(studiedThisWeek)}u / ${weeklyGoal}u`,
    note: hoursLeft > 0 ? `Nog ${formatNumber(hoursLeft)}u tot je weekdoel` : 'Weekdoel behaald',
    tone: 'success',
    icon: BookOpen,
  }

  return <KpiList id="overzicht" items={[...fixedKpis, studyKpi]} className="overview__kpis" />
}
