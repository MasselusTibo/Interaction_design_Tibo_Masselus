import { Avatar } from '../../components/ui/Avatar'
import { Card } from '../../components/ui/Card'
import { messages } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'

export function MessagesCard() {
  return (
    <Card title="Berichten" link={{ label: 'Alle berichten', to: 'berichten' }} className="overview__messages">
      <ul role="list" className="message-list">
        {messages.map(({ id, sender, initials, subject, time, unread }) => (
          <li key={id}>
            <a className="message" href={screenHref('berichten')} data-unread={unread || undefined}>
              <Avatar initials={initials} />
              <span className="message__sender">
                {unread && <span className="visually-hidden">Ongelezen: </span>}
                {sender}
              </span>{' '}
              <span className="message__time">{time}</span>{' '}
              <span className="message__subject">{subject}</span>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  )
}
