import { Bell } from 'lucide-react'
import type { Ref } from 'react'
import { student } from '../../data/mockData'
import { useSettings } from '../../hooks/useSettings'
import type { ScreenMeta } from '../../types'
import { initialsOf } from '../../utils/format'
import { Skeleton } from '../skeleton/Skeleton'
import { Avatar } from '../ui/Avatar'
import { IconButton } from '../ui/IconButton'
import { SearchField } from '../ui/SearchField'

interface PageHeaderProps {
  meta: ScreenMeta
  titleRef: Ref<HTMLHeadingElement>
  /** De regel boven de titel bevat cijfers uit de data */
  isLoading: boolean
}

export function PageHeader({ meta, titleRef, isLoading }: PageHeaderProps) {
  const { firstName, lastName } = useSettings().profile
  return (
    <header className="page-header">
      <div className="page-header__titles">
        {isLoading ? <Skeleton width="16rem" /> : <p className="page-header__eyebrow">{meta.eyebrow}</p>}
        {/* tabIndex -1: na navigatie verplaatsen we de focus naar de titel van het nieuwe scherm */}
        <h1 ref={titleRef} tabIndex={-1}>
          {meta.title}
        </h1>
      </div>

      <SearchField className="page-header__search" />

      <div className="page-header__account">
        <IconButton icon={Bell} label="Meldingen" />
        <div className="profile">
          <Avatar initials={initialsOf(firstName, lastName)} size="l" />
          <div className="profile__text">
            <p className="profile__name">
              {firstName} {lastName}
            </p>
            <p className="profile__meta">{student.program}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
