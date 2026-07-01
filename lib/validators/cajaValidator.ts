import type {
  CashLoanCreateInput,
  CashLoanUpdateInput,
  CashMovementCreateInput,
  CashRegisterCloseInput,
  CashRegisterOpenInput,
  CashRegisterSchedule,
} from "@/types/cajaModule"

export type ValidationResult = {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const positiveNumber = (value?: number) => value === undefined || value >= 0
const validDate = (value?: string) => Boolean(value && !Number.isNaN(Date.parse(value)))

const validateSchedule = (schedule?: CashRegisterSchedule): ValidationResult => {
  const errors: string[] = []
  if (!schedule || schedule.length === 0) {
    return { valid: true, errors }
  }

  schedule.forEach((segment, index) => {
    if (!nonEmpty(segment.label)) {
      errors.push(`El segmento ${index + 1} debe incluir una etiqueta de horario.`)
    }
    if (!nonEmpty(segment.start) || !validDate(`1970-01-01T${segment.start}:00`)) {
      errors.push(`El segmento ${index + 1} tiene una hora de inicio inválida.`)
    }
    if (!nonEmpty(segment.end) || !validDate(`1970-01-01T${segment.end}:00`)) {
      errors.push(`El segmento ${index + 1} tiene una hora de fin inválida.`)
    }
  })

  return { valid: errors.length === 0, errors }
}

export const validateCashRegisterOpenInput = (
  input: CashRegisterOpenInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.fecha) || !validDate(input.fecha)) {
    errors.push("La fecha de apertura no es válida.")
  }
  if (!positiveNumber(input.initialBalance)) {
    errors.push("El saldo inicial debe ser mayor o igual a cero.")
  }
  if (!nonEmpty(input.userId)) {
    errors.push("El usuario responsable es obligatorio.")
  }
  const scheduleResult = validateSchedule(input.schedule)
  if (!scheduleResult.valid) errors.push(...scheduleResult.errors)
  return { valid: errors.length === 0, errors }
}

export const validateCashRegisterCloseInput = (
  input: CashRegisterCloseInput,
): ValidationResult => {
  const errors: string[] = []
  if (!positiveNumber(input.finalBalance)) {
    errors.push("El saldo final debe ser mayor o igual a cero.")
  }
  if (input.closedAt && !validDate(input.closedAt)) {
    errors.push("La fecha de cierre no es válida.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateCashMovementCreateInput = (
  input: CashMovementCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!input.sessionId) {
    errors.push("El id de la caja es obligatorio.")
  }
  if (!input.type) {
    errors.push("El tipo de movimiento es obligatorio.")
  }
  if (!positiveNumber(input.amount) || input.amount === 0) {
    errors.push("El monto del movimiento debe ser mayor que cero.")
  }
  if (!input.paymentMethod) {
    errors.push("El método de pago es obligatorio.")
  }
  if (!nonEmpty(input.fecha) || !validDate(input.fecha)) {
    errors.push("La fecha del movimiento no es válida.")
  }
  if (!input.userId) {
    errors.push("El usuario responsable del movimiento es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateLoanCreateInput = (
  input: CashLoanCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!input.borrower) {
    errors.push("El destinatario del préstamo es obligatorio.")
  }
  if (!positiveNumber(input.amount) || input.amount === 0) {
    errors.push("El monto del préstamo debe ser mayor que cero.")
  }
  if (!nonEmpty(input.fechaPrestamo) || !validDate(input.fechaPrestamo)) {
    errors.push("La fecha del préstamo no es válida.")
  }
  if (!input.status) {
    errors.push("El estado del préstamo es obligatorio.")
  }
  if (input.fechaDevolucion && !validDate(input.fechaDevolucion)) {
    errors.push("La fecha de devolución no es válida.")
  }
  if (!input.userId) {
    errors.push("El usuario responsable del préstamo es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateLoanUpdateInput = (
  input: CashLoanUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.fechaPrestamo && !validDate(input.fechaPrestamo)) {
    errors.push("La fecha del préstamo no es válida.")
  }
  if (input.fechaDevolucion && !validDate(input.fechaDevolucion)) {
    errors.push("La fecha de devolución no es válida.")
  }
  if (input.amount !== undefined && input.amount < 0) {
    errors.push("El monto del préstamo no puede ser negativo.")
  }
  return { valid: errors.length === 0, errors }
}
