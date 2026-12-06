import { ArrowLeft, Check, Mail } from 'lucide-react'
import type { FormEvent, Ref } from 'react'
import { useId, useState } from 'react'
import { Avatar } from '../../components/ui/Avatar'
import { screenHref } from '../../hooks/useHashRoute'
import { useMessages } from '../../hooks/useMessages'
import { useSettings } from '../../hooks/useSettings'
import type { Message } from '../../types'
import { formatMoment } from '../../utils/format'

interface MessageViewProps {
  message: Message
  titleRef: Ref<HTMLHeadingElement>
  /** Nog niet verstuurd antwoord */
  draft: string
  onDraftChange: (draft: string) => void
}

export function MessageView({ message, titleRef, draft, onDraftChange }: MessageViewProps) {
  const { id, name, role, initials, subject, sentAt, body, attachment } = message
  const { unread, replies, setIsUnread, sendReply } = useMessages()
  const { firstName, lastName } = useSettings().profile
  const [justSent, setJustSent] = useState(false)
  const titleId = useId()
  const replyId = useId()

  const isUnread = unread.includes(id)
  const ownReplies = replies.filter((reply) => reply.messageId === id)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onDraftChange('')
    // `required` houdt een leeg veld tegen; enkel spaties tellen ook als leeg
    if (!draft.trim()) return
    sendReply(id, draft.trim())
    setIsUnread(id, false)
    setJustSent(true)
  }

  return (
    <article className="card message-view" aria-labelledby={titleId}>
      <a className="message-view__back" href={screenHref('berichten')}>
        <ArrowLeft aria-hidden="true" />
        Alle berichten
      </a>

      <header className="message-view__header">
        <Avatar initials={initials} size="l" />
        <div>
          <p className="message-view__name">{name}</p>
          <p className="message-view__meta">
            {role} · aan {firstName} {lastName}
          </p>
        </div>
        <time className="message-view__meta" dateTime={sentAt}>
          {formatMoment(sentAt)}
        </time>
      </header>

      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        {subject}
      </h2>

      <div className="message-view__body">
        {body.map((block, index) =>
          typeof block === 'string' ? (
            <p key={index}>{block}</p>
          ) : (
            <ol key={index}>
              {block.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          ),
        )}
      </div>

      {attachment && (
        <a className="attachment" href={import.meta.env.BASE_URL + attachment.path} download>
          <span className="attachment__type" aria-hidden="true">
            PDF
          </span>
          <span>
            <span className="visually-hidden">Download bijlage </span>
            <span className="attachment__name">{attachment.name}</span>{' '}
            <span className="attachment__size">{attachment.size}</span>
          </span>
        </a>
      )}

      {ownReplies.length > 0 && (
        <ul role="list" className="reply-list" aria-label="Jouw antwoorden">
          {ownReplies.map((reply) => (
            <li key={reply.id}>
              <p className="reply-list__meta">
                Jij · <time dateTime={reply.sentAt}>{formatMoment(reply.sentAt)}</time>
              </p>
              <p className="reply-list__text">{reply.text}</p>
            </li>
          ))}
        </ul>
      )}

      <form className="reply-form" onSubmit={handleSubmit}>
        <label htmlFor={replyId}>Antwoorden</label>
        <textarea
          id={replyId}
          required
          placeholder="Schrijf een antwoord…"
          value={draft}
          onChange={(event) => {
            onDraftChange(event.target.value)
            setJustSent(false)
          }}
        />
        <div className="reply-form__actions">
          <button type="submit" className="button button--primary" data-sent={justSent || undefined}>
            {justSent ? <Check aria-hidden="true" /> : <Mail aria-hidden="true" />}
            {justSent ? 'Verstuurd' : 'Verstuur'}
          </button>
          <button type="button" className="button" onClick={() => setIsUnread(id, !isUnread)}>
            Markeer als {isUnread ? 'gelezen' : 'ongelezen'}
          </button>
        </div>
        <p className="visually-hidden" role="status">
          {justSent && `Antwoord verstuurd naar ${name}`}
        </p>
      </form>
    </article>
  )
}
