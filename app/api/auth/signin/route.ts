import { NextResponse } from "next/server"
import { buildSessionCookie } from "@/lib/auth"
import { createSession, authenticateUser } from "@/lib/serverAuth"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : ""
  const password = typeof body?.password === "string" ? body.password : ""

  if (!email || !password) {
    return NextResponse.json({ error: "VALIDATION_FAILED" }, { status: 400 })
  }

  const user = await authenticateUser(email, password)

  if (!user) {
    return NextResponse.json({ error: "INVALID_CREDENTIALS" }, { status: 401 })
  }

  const session = await createSession(user.id)
  const response = NextResponse.json(
    {
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        rolId: user.rolId,
        activo: user.activo,
      },
    },
    { status: 200 }
  )

  response.cookies.set(buildSessionCookie(session.token))
  return response
}
