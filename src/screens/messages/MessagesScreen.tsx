import type { CSSProperties } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { MessageLink } from '../../components/ui/MessageLink'
import { messages } from '../../data/mockData'
import { useMessages } from '../../hooks/useMessages'
import { withViewTransition } from '../../hooks/withViewTransition'
import { pluralize } from '../../utils/format'
import { MessageView } from './MessageView'
import './messages.css'

type Filter = 'all' | 'unread' | 'teacher' | 'administration'

/**
 * Breed: lijst en bericht naast elkaar. Smal: de lijst, en na een klik het bericht (CSS kiest via data-open).
 * Welk bericht open staat komt uit de URL, dus de terugknop werkt ook op mobiel.
 */
export function MessagesScreen({ openId }: { openId?: string }) {
  const { unread, setIsUnread } = useMessages()
  const [filter, setFilter] = useState<Filter>('all')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const inboxRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const previousId = useRef(openId)

  const opened = messages.find((message) => message.id === openId)

  const visible = messages.filter((message) => {
    if (filter === 'all') return true
    // Wat je net opende blijft staan, anders verdwijnt het onder je muis uit de lijst
    if (filter === 'unread') return unread.includes(message.id) || message.id === openId
    return message.category === filter
  })

  // Nog niets gekozen: op een breed scherm staat het eerste bericht al open (zonder het als gelezen te markeren)
  const shown = opened ?? visible[0] ?? messages[0]

  const openedId = opened?.id
  useEffect(() => {
    if (openedId) setIsUnread(openedId, false)
    // Enkel bij het openen: daarna kan je het bericht opnieuw als ongelezen markeren
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [openedId])

  // Smal scherm: de lijst en het bericht wisselen elkaar af, dus de focus verhuist mee
  useLayoutEffect(() => {
    const closedId = previousId.current
    if (closedId === openId) return
    previousId.current = openId

    if (!inboxRef.current?.checkVisibility()) {
      window.scrollTo({ top: 0 })
      titleRef.current?.focus({ preventScroll: true })
    } else if (!openId && closedId) {
      document.getElementById(`bericht-${closedId}`)?.focus()
    }
  }, [openId])

  const filters: { value: Filter; label: string; count?: number }[] = [
    { value: 'all', label: 'Alle', count: messages.length },
    { value: 'unread', label: 'Ongelezen', count: unread.length },
    { value: 'teacher', label: 'Docenten' },
    { value: 'administration', label: 'Administratie' },
  ]

  return (
    <div className="messages" data-open={Boolean(opened) || undefined}>
      <section ref={inboxRef} className="card inbox" aria-label="Postvak">
        <ChipGroup
          legend="Filter berichten"
          options={filters}
          value={filter}
          onChange={(next) => withViewTransition(() => setFilter(next), 'filter')}
        />
        <p className="visually-hidden" aria-live="polite">
          {pluralize(visible.length, 'bericht', 'berichten')} getoond
        </p>

        {visible.length > 0 ? (
          <ul role="list" className="inbox__list">
            {visible.map((message) => (
              <li
                key={message.id}
                className="filter-item"
                style={{ '--transition-name': `bericht-${message.id}` } as CSSProperties}
              >
                <MessageLink message={message} isCurrent={message.id === shown.id} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="inbox__empty">Geen ongelezen berichten. Je bent helemaal mee.</p>
        )}
      </section>

      {/* Wat je al typte blijft per bericht bewaard als je er een ander opent */}
      <MessageView
        key={shown.id}
        message={shown}
        titleRef={titleRef}
        draft={drafts[shown.id] ?? ''}
        onDraftChange={(draft) => setDrafts((current) => ({ ...current, [shown.id]: draft }))}
      />

      <p className="visually-hidden" aria-live="polite">
        {opened && `Bericht geopend: ${opened.subject}`}
      </p>
    </div>
  )
}
