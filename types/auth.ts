// Tipos para el módulo de autenticación

export type Role = {
  id: number
  nombre: string
  descripcion?: string | null
  permisos?: string[]
}

export type User = {
  id: number
  email: string
  nombre: string
  rolId: number
  activo: boolean
}

export type Session = {
  id: string
  userId: number
  token: string
  createdAt: string
  expiresAt: string
}
