import { Card } from '../../components/ui/Card'
import { MessageLink } from '../../components/ui/MessageLink'
import { messages } from '../../data/mockData'

export function MessagesCard() {
  return (
    <Card title="Berichten" link={{ label: 'Alle berichten', to: 'berichten' }} className="overview__messages">
      <ul role="list" className="message-list">
        {messages.slice(0, 4).map((message) => (
          <li key={message.id}>
            <MessageLink message={message} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
