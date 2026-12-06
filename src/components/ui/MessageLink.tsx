import { NOW } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { useMessages } from '../../hooks/useMessages'
import type { Message } from '../../types'
import { formatRelativeDay } from '../../utils/format'
import { Avatar } from './Avatar'

/** Rij in een lijst met berichten: een gewone link, dus elk bericht heeft een eigen URL. */
export function MessageLink({ message, isCurrent }: { message: Message; isCurrent?: boolean }) {
  const { id, sender, initials, subject, sentAt } = message
  const isUnread = useMessages().unread.includes(id)
  return (
    <a
      id={`bericht-${id}`}
      className="message"
      href={screenHref('berichten', id)}
      data-unread={isUnread || undefined}
      aria-current={isCurrent || undefined}
    >
      <Avatar initials={initials} />
      <span className="message__sender">
        {isUnread && <span className="visually-hidden">Ongelezen: </span>}
        {sender}
      </span>{' '}
      <time className="message__time" dateTime={sentAt}>
        {formatRelativeDay(NOW, sentAt)}
      </time>{' '}
      <span className="message__subject">{subject}</span>
    </a>
  )
}
