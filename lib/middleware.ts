import { getSessionFromToken, extractTokenFromCookieHeader } from './serverAuth'

// Wrapper para route handlers (app router) que requieren autenticación.
export function withAuth(handler: (req: Request, session: any) => Promise<Response> | Response) {
  return async (req: Request) => {
    const cookie = req.headers.get('cookie')
    const token = extractTokenFromCookieHeader(cookie)
    const session = await getSessionFromToken(token)
    if (!session) {
      return new Response('Unauthorized', { status: 401 })
    }
    return handler(req, session)
  }
}

// Helper para uso en server-side (app router u otros handlers de servidor)
export async function requireAuthServer(req: Request) {
  const cookie = req.headers.get('cookie')
  const token = extractTokenFromCookieHeader(cookie)
  const session = await getSessionFromToken(token)
  if (!session) throw new Error('UNAUTHORIZED')
  return session
}
