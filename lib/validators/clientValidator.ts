import {
  ClientCreateInput,
  ClientEntity,
  ClientPhone,
  ClientEmail,
  ClientAddress,
} from "@/types/clientModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[0-9+()\s-]{6,20}$/

const validatePhone = (phone: ClientPhone): ValidationResult => {
  const errors: string[] = []
  if (!phone.number || !phonePattern.test(phone.number)) {
    errors.push(`Teléfono inválido: ${phone.number}`)
  }
  if (!phone.type) {
    errors.push("El tipo de teléfono es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

const validateEmail = (email: ClientEmail): ValidationResult => {
  const errors: string[] = []
  if (!email.email || !emailPattern.test(email.email)) {
    errors.push(`Email inválido: ${email.email}`)
  }
  if (!email.type) {
    errors.push("El tipo de email es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

const validateAddress = (address: ClientAddress): ValidationResult => {
  const errors: string[] = []
  if (!address.street) {
    errors.push("La calle es obligatoria.")
  }
  if (!address.city) {
    errors.push("La ciudad es obligatoria.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateClientCreateInput = (
  input: ClientCreateInput,
): ValidationResult => {
  const errors: string[] = []

  if (!input.name) {
    errors.push("El nombre del cliente es obligatorio.")
  }
  if (!input.company) {
    errors.push("La empresa del cliente es obligatoria.")
  }
  if (!input.primaryEmail || !emailPattern.test(input.primaryEmail)) {
    errors.push("El email principal es inválido.")
  }
  if (!input.primaryPhone || !phonePattern.test(input.primaryPhone)) {
    errors.push("El teléfono principal es inválido.")
  }
  if (!input.status) {
    errors.push("El estado del cliente es obligatorio.")
  }
  if (input.emails) {
    input.emails.forEach((email) => {
      const result = validateEmail(email)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.phones) {
    input.phones.forEach((phone) => {
      const result = validatePhone(phone)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.address) {
    const result = validateAddress(input.address)
    if (!result.valid) errors.push(...result.errors)
  }

  return { valid: errors.length === 0, errors }
}

export const validateClientUpdateInput = (
  input: Partial<ClientEntity>,
): ValidationResult => {
  const errors: string[] = []

  if (input.primaryEmail && !emailPattern.test(input.primaryEmail)) {
    errors.push("El email principal es inválido.")
  }
  if (input.primaryPhone && !phonePattern.test(input.primaryPhone)) {
    errors.push("El teléfono principal es inválido.")
  }
  if (input.emails) {
    input.emails.forEach((email) => {
      const result = validateEmail(email)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.phones) {
    input.phones.forEach((phone) => {
      const result = validatePhone(phone)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.address) {
    const result = validateAddress(input.address)
    if (!result.valid) errors.push(...result.errors)
  }

  return { valid: errors.length === 0, errors }
}

export const normalizeClientForStorage = (
  input: ClientCreateInput,
): ClientEntity => {
  const now = new Date().toISOString()
  return {
    id: `cli_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    name: input.name,
    company: input.company,
    status: input.status,
    primaryEmail: input.primaryEmail,
    primaryPhone: input.primaryPhone,
    whatsapp: input.whatsapp,
    phones: input.phones ?? [],
    emails: input.emails ?? [{ id: `email_${Date.now()}`, email: input.primaryEmail, type: "principal" }],
    address: input.address,
    notes: input.notes,
    equipos: input.equipos ?? [],
    historialReparaciones: input.historialReparaciones ?? [],
    historialCompras: input.historialCompras ?? [],
    garantias: input.garantias ?? [],
    attachments: input.attachments ?? [],
    labels: input.labels ?? [],
    audit: input.audit ?? [],
    createdAt: now,
    updatedAt: now,
  }
}
