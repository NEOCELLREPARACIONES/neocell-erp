import { Session } from "../types/auth"

// In-memory session store placeholder.
// Replace by Redis or another store in production.

const sessions = new Map<string, Session>()

export const saveSession = (session: Session) => {
  sessions.set(session.token, session)
}

export const getSession = (token: string): Session | null => {
  return sessions.get(token) ?? null
}

export const deleteSession = (token: string) => {
  sessions.delete(token)
}

export const clearSessions = () => {
  sessions.clear()
}
