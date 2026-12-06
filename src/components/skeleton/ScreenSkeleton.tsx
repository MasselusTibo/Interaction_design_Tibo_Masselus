import type { ScreenId } from '../../types'
import { Repeat, Skeleton, SkeletonCard, SkeletonChart, SkeletonChips, SkeletonKpis, SkeletonRows } from './Skeleton'

// Elke skeleton gebruikt de layout-classes van het echte scherm (.overview, .agenda…).
// Zo staan de kaarten op elke breedte al op hun definitieve plaats.

function OverviewSkeleton() {
  return (
    <div className="overview">
      <SkeletonKpis className="overview__kpis" />
      <SkeletonCard className="overview__today">
        <SkeletonChips widths={['7rem', '6.5rem']} />
        <SkeletonRows count={3} lines={3} />
        <Skeleton shape="block" height="7rem" />
      </SkeletonCard>
      <SkeletonCard className="overview__deadlines">
        <SkeletonChips widths={['6.5rem', '7rem', '7.5rem', '7rem']} />
        <SkeletonRows count={5} lead="block" trail="6rem" />
      </SkeletonCard>
      <SkeletonCard className="overview__study">
        <Skeleton width="60%" />
        <SkeletonChart heights={[50, 88, 38, 10, 25, 50, 25]} />
        <Skeleton width="40%" />
      </SkeletonCard>
      <SkeletonCard className="overview__credits">
        <div className="skeleton-center">
          <Skeleton shape="circle" width="10rem" height="10rem" />
        </div>
        <div>
          <Repeat count={3}>{() => <Skeleton />}</Repeat>
        </div>
      </SkeletonCard>
      <SkeletonCard className="overview__courses">
        <SkeletonRows count={3} lines={3} trail="3rem" />
      </SkeletonCard>
      <SkeletonCard className="overview__goals">
        <Skeleton />
        <SkeletonRows count={4} lines={1} lead="block" />
        <Skeleton shape="pill" />
      </SkeletonCard>
      <SkeletonCard className="overview__messages">
        <SkeletonRows count={4} lead="circle" />
      </SkeletonCard>
    </div>
  )
}

function AgendaSkeleton() {
  return (
    <div className="agenda">
      <div className="agenda__toolbar">
        <SkeletonChips widths={['3rem', '3rem', '10rem']} />
        <SkeletonChips widths={['4rem', '6rem', '5.5rem']} />
      </div>
      <div className="agenda__calendar">
        {/* Week op een breed venster, dag op een smal: zelfde grens als initialView in AgendaScreen */}
        <div className="card skeleton-narrow">
          <SkeletonRows count={4} lines={3} lead="block" />
        </div>
        <div className="card skeleton-wide">
          <Skeleton />
          <SkeletonChart heights={[100, 100, 100, 100, 100]} />
          <SkeletonChart heights={[70, 100, 60, 100, 40]} />
          <SkeletonChart heights={[100, 60, 80, 50, 70]} />
        </div>
      </div>
      <div className="agenda__aside">
        <SkeletonCard className="skeleton-wide">
          <SkeletonRows count={3} lines={3} />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonRows count={3} lead="block" />
        </SkeletonCard>
      </div>
    </div>
  )
}

function CoursesSkeleton() {
  return (
    <div className="courses">
      <div className="courses__toolbar">
        <SkeletonChips widths={['6rem', '6rem', '6rem', '6.5rem', '7.5rem']} />
        <Skeleton shape="pill" width="18rem" />
      </div>
      <div className="courses__grid">
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index} className="course-card">
            <Skeleton width="45%" />
            <div>
              <Skeleton shape="title" width="75%" />
              <Skeleton width="50%" />
            </div>
            <Skeleton width="85%" />
            <Skeleton />
            <div className="skeleton-split">
              <Skeleton shape="value" width="5rem" />
              <Skeleton shape="pill" width="6rem" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DeadlinesSkeleton() {
  return (
    <div className="deadlines">
      <div className="deadlines__toolbar">
        <SkeletonChips widths={['6.5rem', '7rem', '7rem', '7.5rem']} />
        <div className="deadlines__selects">
          <Skeleton shape="pill" />
          <Skeleton shape="pill" />
        </div>
      </div>
      <div className="card deadlines__list">
        {[1, 4, 2, 3].map((count) => (
          <div key={count}>
            <Skeleton width="6rem" />
            <SkeletonRows count={count} lines={4} lead="block" trail="6rem" />
          </div>
        ))}
      </div>
      <div className="deadlines__aside">
        <SkeletonCard>
          <Skeleton shape="block" height="26rem" />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonRows count={5} />
        </SkeletonCard>
      </div>
    </div>
  )
}

function ResultsSkeleton() {
  return (
    <div className="results">
      <SkeletonKpis />
      <SkeletonCard className="results__average" titleWidth="18rem">
        <Skeleton width="60%" />
        <SkeletonChart heights={[48, 56, 41, 62]} />
      </SkeletonCard>
      <SkeletonCard className="results__credits" titleWidth="12rem">
        <Repeat count={3}>
          {() => (
            <>
              <Skeleton width="60%" />
              <Skeleton />
            </>
          )}
        </Repeat>
        <Skeleton width="80%" />
      </SkeletonCard>
      <SkeletonCard className="results__table skeleton-table">
        <SkeletonRows count={19} lines={1} trail="6rem" />
      </SkeletonCard>
    </div>
  )
}

function MessagesSkeleton({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="messages" data-open={isOpen || undefined}>
      <div className="card inbox">
        <SkeletonChips widths={['7rem', '8.5rem', '6rem', '7.5rem']} />
        <SkeletonRows count={8} lead="circle" />
      </div>
      <div className="card message-view">
        <SkeletonRows count={1} lead="circle" />
        <Skeleton shape="title" width="70%" />
        <div>
          <Repeat count={18}>{(line) => <Skeleton width={line % 3 === 2 ? '55%' : '95%'} />}</Repeat>
        </div>
        <Skeleton shape="block" height="7.5rem" />
        <SkeletonChips widths={['8.5rem', '12rem']} />
      </div>
    </div>
  )
}

function SettingsSkeleton() {
  return (
    <div className="settings">
      <div className="settings__column">
        <SkeletonCard>
          <SkeletonRows count={1} lead="circle" trail="9rem" />
        </SkeletonCard>
        {[4, 4, 2].map((count, index) => (
          <SkeletonCard key={index}>
            <SkeletonRows count={count} trail="5rem" />
          </SkeletonCard>
        ))}
      </div>
      <div className="settings__column">
        <SkeletonCard className="track-card">
          <div>
            <Repeat count={3}>{() => <Skeleton />}</Repeat>
          </div>
          <Skeleton shape="pill" width="9.5rem" />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonRows count={4} lines={1} />
        </SkeletonCard>
      </div>
    </div>
  )
}

interface ScreenSkeletonProps {
  id: ScreenId
  /** Open onderdeel, bv. een bericht */
  item?: string
}

export function ScreenSkeleton({ id, item }: ScreenSkeletonProps) {
  switch (id) {
    case 'overzicht':
      return <OverviewSkeleton />
    case 'agenda':
      return <AgendaSkeleton />
    case 'vakken':
      return <CoursesSkeleton />
    case 'deadlines':
      return <DeadlinesSkeleton />
    case 'resultaten':
      return <ResultsSkeleton />
    case 'berichten':
      return <MessagesSkeleton isOpen={Boolean(item)} />
    case 'instellingen':
      return <SettingsSkeleton />
  }
}
