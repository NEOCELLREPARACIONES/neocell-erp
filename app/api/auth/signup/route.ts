import { NextResponse } from "next/server"
import { buildSessionCookie } from "@/lib/auth"
import { createSession, createUser } from "@/lib/serverAuth"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : ""
  const nombre = typeof body?.nombre === "string" ? body.nombre.trim() : ""
  const password = typeof body?.password === "string" ? body.password : ""

  if (!email || !nombre || !password) {
    return NextResponse.json({ error: "VALIDATION_FAILED" }, { status: 400 })
  }

  try {
    const user = await createUser({ email, nombre, password })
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
      { status: 201 }
    )

    response.cookies.set(buildSessionCookie(session.token))
    return response
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_IN_USE") {
      return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 })
    }

    if (error instanceof Error && error.message === "DEFAULT_ROLE_NOT_FOUND") {
      return NextResponse.json({ error: "DEFAULT_ROLE_NOT_FOUND" }, { status: 500 })
    }

    return NextResponse.json({ error: "UNEXPECTED_ERROR" }, { status: 500 })
  }
}
