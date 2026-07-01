import { randomBytes, scryptSync, timingSafeEqual } from "crypto"
import { prisma } from "./prisma"
import { extractTokenFromCookieHeader } from "./auth"

export { extractTokenFromCookieHeader }

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 días
const SESSION_TOKEN_BYTES = 48
const SESSION_COOKIE_NAME = "neocell_session"

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex")
  const derivedKey = scryptSync(password, salt, 64)
  return `${salt}:${derivedKey.toString("hex")}`
}

function verifyPassword(password: string, storedHash: string) {
  const [salt, derivedKeyHex] = storedHash.split(":")
  if (!salt || !derivedKeyHex) return false

  const derivedKey = scryptSync(password, salt, 64)
  const storedKey = Buffer.from(derivedKeyHex, "hex")
  if (storedKey.length !== derivedKey.length) return false

  return timingSafeEqual(storedKey, derivedKey)
}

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

export async function createUser({
  email,
  nombre,
  password,
  rolId,
}: {
  email: string
  nombre: string
  password: string
  rolId?: number
}) {
  const existing = await prisma.usuario.findUnique({
    where: { email },
  })

  if (existing) {
    throw new Error("EMAIL_IN_USE")
  }

  const defaultRole =
    rolId ??
    (await prisma.rol.findFirst({
      orderBy: { id: "asc" },
    }))?.id

  if (!defaultRole) {
    throw new Error("DEFAULT_ROLE_NOT_FOUND")
  }

  return prisma.usuario.create({
    data: {
      email,
      nombre,
      password: hashPassword(password),
      rolId: defaultRole,
    },
  })
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.usuario.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      nombre: true,
      password: true,
      rolId: true,
      activo: true,
    },
  })

  if (!user || !user.activo) {
    return null
  }

  if (!verifyPassword(password, user.password)) {
    return null
  }

  await prisma.usuario.update({
    where: { id: user.id },
    data: { lastLogin: new Date() },
  })

  return user
}

export async function createSession(userId: number) {
  const token = randomBytes(SESSION_TOKEN_BYTES).toString("hex")
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS)

  return prisma.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  })
}

export async function invalidateSession(token: string) {
  await prisma.session.deleteMany({
    where: { token },
  })
}

export async function getUserFromSessionToken(token: string | null) {
  if (!token) return null

  const session = await prisma.session.findUnique({
    where: { token },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          nombre: true,
          rolId: true,
          activo: true,
        },
      },
    },
  })

  if (!session || !session.user) return null

  if (session.expiresAt < new Date() || !session.user.activo) {
    await prisma.session.deleteMany({ where: { token } })
    return null
  }

  await prisma.session.update({
    where: { token },
    data: { lastUsedAt: new Date() },
  })

  return session.user
}

export async function getSessionFromToken(token: string | null) {
  if (!token) return null

  const session = await prisma.session.findUnique({
    where: { token },
  })

  if (!session) return null

  if (session.expiresAt < new Date()) {
    await prisma.session.deleteMany({ where: { token } })
    return null
  }

  return {
    id: session.id,
    token: session.token,
    userId: session.userId,
    createdAt: session.createdAt.toISOString(),
    expiresAt: session.expiresAt.toISOString(),
  }
}

export async function userHasPermission(userId: number, permissionKey: string) {
  const user = await prisma.usuario.findUnique({
    where: { id: userId },
    include: {
      rol: {
        include: {
          permisos: true,
        },
      },
    },
  })

  return !!user?.rol?.permisos?.some((perm: { clave: string }) => perm.clave === permissionKey)
}
