import { NextResponse } from "next/server"
import { getUserFromSessionToken } from "@/lib/serverAuth"
import { extractTokenFromCookieHeader } from "@/lib/auth"

export async function GET(req: Request) {
  const token = extractTokenFromCookieHeader(req.headers.get("cookie"))

  if (!token) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const user = await getUserFromSessionToken(token)
  if (!user) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  return NextResponse.json({ ok: true, user: { id: user.id, email: user.email, nombre: user.nombre, rolId: user.rolId, activo: user.activo } })
}
