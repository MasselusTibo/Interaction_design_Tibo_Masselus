import type { CSSProperties, ReactNode } from 'react'
import './skeleton.css'

interface SkeletonProps {
  /** line: tekst · title: kop · value: groot cijfer · pill: knop of chip · circle: avatar · block: vlak */
  shape?: 'line' | 'title' | 'value' | 'pill' | 'circle' | 'block'
  width?: string
  height?: string
}

/** Eén grijze balk of vorm. Alles is decoratief: AppShell zegt aan schermlezers dat er geladen wordt. */
export function Skeleton({ shape = 'line', width, height }: SkeletonProps) {
  return (
    <span
      className={`skeleton skeleton--${shape}`}
      style={{ inlineSize: width, blockSize: height } as CSSProperties}
      aria-hidden="true"
    />
  )
}

interface RepeatProps {
  count: number
  children: (index: number) => ReactNode
}

export function Repeat({ count, children }: RepeatProps) {
  return Array.from({ length: count }, (_, index) => (
    <div key={index} className="skeleton-item">
      {children(index)}
    </div>
  ))
}

interface SkeletonRowsProps {
  count: number
  /** Vorm links: avatar of datumblok */
  lead?: 'circle' | 'block'
  /** Breedte van de badge of bediening rechts */
  trail?: string
  lines?: number
}

// Wisselende breedtes, zodat het op echte tekst lijkt
const WIDTHS = ['70%', '85%', '60%', '75%', '50%']

/** Lijst waarvan elke rij even hoog is als een echte rij (bericht, deadline, les…). */
export function SkeletonRows({ count, lead, trail, lines = 2 }: SkeletonRowsProps) {
  return (
    <div>
      <Repeat count={count}>
        {(row) => (
          <div className="skeleton-row">
            {lead && <Skeleton shape={lead} width="2.5rem" height="2.5rem" />}
            <div className="skeleton-row__text">
              <Repeat count={lines}>
                {(line) => <Skeleton width={line === 0 ? WIDTHS[row % WIDTHS.length] : WIDTHS[(row + line + 1) % WIDTHS.length]} />}
              </Repeat>
            </div>
            {trail && <Skeleton shape="pill" width={trail} height="1.5rem" />}
          </div>
        )}
      </Repeat>
    </div>
  )
}

/** Rij chips of keuzelijsten */
export function SkeletonChips({ widths }: { widths: string[] }) {
  return (
    <div className="chip-group">
      {widths.map((width, index) => (
        <Skeleton key={index} shape="pill" width={width} />
      ))}
    </div>
  )
}

interface SkeletonCardProps {
  className?: string
  titleWidth?: string
  children: ReactNode
}

export function SkeletonCard({ className = '', titleWidth = '9rem', children }: SkeletonCardProps) {
  return (
    <div className={`card ${className}`}>
      <Skeleton shape="title" width={titleWidth} />
      {children}
    </div>
  )
}

/** De vier kerncijfers van Overzicht en Resultaten */
export function SkeletonKpis({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="kpi-list">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="card kpi">
            <div className="kpi__label">
              <Skeleton shape="circle" width="2.5rem" height="2.5rem" />
              <Skeleton width="5rem" />
            </div>
            <Skeleton shape="value" width="70%" />
            <Skeleton width="85%" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Grafiek met balken van verschillende hoogte */
export function SkeletonChart({ heights }: { heights: number[] }) {
  return (
    <div className="skeleton-chart">
      {heights.map((height, index) => (
        <Skeleton key={index} shape="block" height={`${height}%`} />
      ))}
    </div>
  )
}
