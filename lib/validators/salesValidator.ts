import type {
  SaleCreateInput,
  SaleUpdateInput,
  SaleProductItem,
  SalePaymentHistoryItem,
} from "@/types/salesModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const positiveNumber = (value?: number) => value === undefined || value >= 0

const validateProductItem = (item: SaleProductItem): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(item.productoId)) {
    errors.push("Cada producto debe tener un productoId.")
  }
  if (item.cantidad <= 0) {
    errors.push("La cantidad debe ser mayor que cero.")
  }
  if (!positiveNumber(item.precioCosto)) {
    errors.push("El precio de costo debe ser mayor o igual a cero.")
  }
  if (!positiveNumber(item.precioVenta)) {
    errors.push("El precio de venta debe ser mayor o igual a cero.")
  }
  return { valid: errors.length === 0, errors }
}

const validatePaymentHistoryItem = (
  item: SalePaymentHistoryItem,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(item.method)) {
    errors.push("El método de pago es obligatorio.")
  }
  if (!positiveNumber(item.amount)) {
    errors.push("El monto del pago debe ser mayor o igual a cero.")
  }
  if (!nonEmpty(item.fecha) || Number.isNaN(Date.parse(item.fecha))) {
    errors.push("La fecha del pago no es válida.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateSaleCreateInput = (
  input: SaleCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.fecha) || Number.isNaN(Date.parse(input.fecha))) {
    errors.push("La fecha de venta no es válida.")
  }
  if (!input.productos || input.productos.length === 0) {
    errors.push("La venta debe incluir al menos un producto.")
  } else {
    input.productos.forEach((item) => {
      const result = validateProductItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (!positiveNumber(input.totalVenta)) {
    errors.push("El total de venta debe ser mayor o igual a cero.")
  }
  if (!input.paymentMethod) {
    errors.push("El método de pago es obligatorio.")
  }
  if (!input.paymentState) {
    errors.push("El estado del pago es obligatorio.")
  }
  if (input.fechaCompromisoPago && Number.isNaN(Date.parse(input.fechaCompromisoPago))) {
    errors.push("La fecha de compromiso de pago no es válida.")
  }
  if (input.fechaCobro && Number.isNaN(Date.parse(input.fechaCobro))) {
    errors.push("La fecha de cobro no es válida.")
  }
  if (input.paymentHistory) {
    input.paymentHistory.forEach((item) => {
      const result = validatePaymentHistoryItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  return { valid: errors.length === 0, errors }
}

export const validateSaleUpdateInput = (
  input: SaleUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.fecha && Number.isNaN(Date.parse(input.fecha))) {
    errors.push("La fecha de venta no es válida.")
  }
  if (input.productos) {
    input.productos.forEach((item) => {
      const result = validateProductItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.totalVenta !== undefined && !positiveNumber(input.totalVenta)) {
    errors.push("El total de venta debe ser mayor o igual a cero.")
  }
  if (input.fechaCompromisoPago && Number.isNaN(Date.parse(input.fechaCompromisoPago))) {
    errors.push("La fecha de compromiso de pago no es válida.")
  }
  if (input.fechaCobro && Number.isNaN(Date.parse(input.fechaCobro))) {
    errors.push("La fecha de cobro no es válida.")
  }
  if (input.paymentHistory) {
    input.paymentHistory.forEach((item) => {
      const result = validatePaymentHistoryItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  return { valid: errors.length === 0, errors }
}
