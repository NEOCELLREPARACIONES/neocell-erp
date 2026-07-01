const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 días
const SESSION_COOKIE_NAME = "neocell_session"

export function buildSessionCookie(token: string) {
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  }
}

export function buildClearSessionCookie() {
  return {
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  }
}

export const extractTokenFromCookieHeader = (cookieHeader: string | null): string | null => {
  if (!cookieHeader) return null
  const parts = cookieHeader.split(";")
  for (const part of parts) {
    const [key, value] = part.trim().split("=")
    if (key === SESSION_COOKIE_NAME) {
      return decodeURIComponent(value ?? "")
    }
  }
  return null
}

export function getSessionCookieName() {
  return SESSION_COOKIE_NAME
}
