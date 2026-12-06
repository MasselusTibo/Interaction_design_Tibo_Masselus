import { createContext, use } from 'react'
import { messages, NOW } from '../data/mockData'
import type { Reply } from '../types'
import { useStoredState } from './useStoredState'

const initialUnread = messages.filter((message) => message.unread).map((message) => message.id)

const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isReplyList = (value: unknown): value is Reply[] =>
  Array.isArray(value) &&
  value.every((item) => ['id', 'messageId', 'text', 'sentAt'].every((key) => typeof item?.[key] === 'string'))

/** Gelezen/ongelezen en antwoorden, bewaard in localStorage. Wordt één keer gebruikt, in AppShell. */
export function useMessagesState() {
  const [unread, setUnread] = useStoredState('studiekompas-unread', initialUnread, isStringList)
  const [replies, setReplies] = useStoredState<Reply[]>('studiekompas-replies', [], isReplyList)

  return {
    /** Id's van de ongelezen berichten */
    unread,
    replies,
    setIsUnread: (id: string, isUnread: boolean) =>
      setUnread((current) => [...current.filter((item) => item !== id), ...(isUnread ? [id] : [])]),
    sendReply: (messageId: string, text: string) =>
      setReplies((current) => [...current, { id: crypto.randomUUID(), messageId, text, sentAt: NOW }]),
  }
}

export const MessagesContext = createContext<ReturnType<typeof useMessagesState> | null>(null)

/** Context, want de teller in de navigatie, het Overzicht en Berichten tonen dezelfde stand. */
export function useMessages() {
  const value = use(MessagesContext)
  if (!value) throw new Error('useMessages hoort binnen MessagesContext')
  return value
}
