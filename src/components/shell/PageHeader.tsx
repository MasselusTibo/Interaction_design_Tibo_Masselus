import { Bell } from 'lucide-react'
import type { Ref } from 'react'
import { student } from '../../data/mockData'
import type { ScreenMeta } from '../../types'
import { Avatar } from '../ui/Avatar'
import { IconButton } from '../ui/IconButton'
import { SearchField } from '../ui/SearchField'

interface PageHeaderProps {
  meta: ScreenMeta
  titleRef: Ref<HTMLHeadingElement>
}

export function PageHeader({ meta, titleRef }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="page-header__titles">
        <p className="page-header__eyebrow">{meta.eyebrow}</p>
        {/* tabIndex -1: na navigatie verplaatsen we de focus naar de titel van het nieuwe scherm */}
        <h1 ref={titleRef} tabIndex={-1}>
          {meta.title}
        </h1>
      </div>

      <SearchField className="page-header__search" />

      <div className="page-header__account">
        <IconButton icon={Bell} label="Meldingen" />
        <div className="profile">
          <Avatar initials={student.initials} size="l" />
          <div className="profile__text">
            <p className="profile__name">
              {student.firstName} {student.lastName}
            </p>
            <p className="profile__meta">{student.program}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
