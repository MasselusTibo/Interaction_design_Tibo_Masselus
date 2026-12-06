import { CoursesCard } from './CoursesCard'
import { CreditsCard } from './CreditsCard'
import { DeadlinesCard } from './DeadlinesCard'
import { GoalsCard } from './GoalsCard'
import { MessagesCard } from './MessagesCard'
import { OverviewKpis } from './OverviewKpis'
import { StudyTimeCard } from './StudyTimeCard'
import { TodayCard } from './TodayCard'
import './overview.css'

/**
 * De volgorde in de DOM is die van mobiel (lesrooster eerst). Op desktop staat het lesrooster
 * rechts; `reading-flow` in de CSS laat de tab-volgorde dan de visuele volgorde volgen.
 */
export function OverviewScreen() {
  return (
    <div className="overview">
      <OverviewKpis />
      <TodayCard />
      <DeadlinesCard />
      <StudyTimeCard />
      <CreditsCard />
      <CoursesCard />
      <GoalsCard />
      <MessagesCard />
    </div>
  )
}
