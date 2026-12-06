import type { LucideIcon } from 'lucide-react'
import { BookOpen, Calendar, ChartLine, Clock, House, Mail, Settings } from 'lucide-react'
import type { ScreenId } from '../../types'

export interface NavItem {
  id: ScreenId
  icon: LucideIcon
}

/** Hoofdnavigatie in de sidebar (desktop). */
export const primaryNav: NavItem[] = [
  { id: 'overzicht', icon: House },
  { id: 'agenda', icon: Calendar },
  { id: 'vakken', icon: BookOpen },
  { id: 'deadlines', icon: Clock },
  { id: 'resultaten', icon: ChartLine },
  { id: 'berichten', icon: Mail },
]

export const settingsNav: NavItem = { id: 'instellingen', icon: Settings }

/** Bottom bar op mobiel: 4 rechtstreekse items + "Meer". */
export const bottomNav: NavItem[] = primaryNav.slice(0, 4)

/** Items achter "Meer" op mobiel. */
export const moreNav: NavItem[] = [primaryNav[4], primaryNav[5], settingsNav]
