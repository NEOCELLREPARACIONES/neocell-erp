import { NextResponse } from "next/server"
import { buildClearSessionCookie, extractTokenFromCookieHeader } from "@/lib/auth"
import { invalidateSession } from "@/lib/serverAuth"

export async function POST(req: Request) {
  const token = extractTokenFromCookieHeader(req.headers.get("cookie"))
  if (token) {
    await invalidateSession(token)
  }

  const response = NextResponse.json({ ok: true }, { status: 200 })
  response.cookies.set(buildClearSessionCookie())
  return response
}
