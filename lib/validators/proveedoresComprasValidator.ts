import type {
  PurchaseAttachmentCreateInput,
  PurchaseCreateInput,
  PurchaseProductItem,
  PurchaseUpdateInput,
  SupplierCreateInput,
  SupplierUpdateInput,
} from "@/types/proveedoresComprasModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const positiveNumber = (value?: number) => value === undefined || value >= 0
const validDate = (value?: string) => Boolean(value && !Number.isNaN(Date.parse(value)))

const validateSupplierInput = (
  input: SupplierCreateInput | SupplierUpdateInput,
  isUpdate = false,
): ValidationResult => {
  const errors: string[] = []
  if (!isUpdate || input.codigoInterno !== undefined) {
    if (!nonEmpty(input.codigoInterno)) {
      errors.push("El código interno del proveedor es obligatorio.")
    }
  }
  if (!isUpdate || input.razonSocial !== undefined) {
    if (!nonEmpty(input.razonSocial)) {
      errors.push("La razón social es obligatoria.")
    }
  }
  if (!isUpdate || input.cuit !== undefined) {
    if (!nonEmpty(input.cuit)) {
      errors.push("El CUIT del proveedor es obligatorio.")
    }
  }
  if (!isUpdate || input.condicionFiscal !== undefined) {
    if (!nonEmpty(input.condicionFiscal)) {
      errors.push("La condición fiscal es obligatoria.")
    }
  }
  return { valid: errors.length === 0, errors }
}

const validateProductItem = (item: PurchaseProductItem): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(item.productoId)) {
    errors.push("Cada producto debe tener un productoId.")
  }
  if (!positiveNumber(item.cantidad) || item.cantidad === 0) {
    errors.push("La cantidad del producto debe ser mayor que cero.")
  }
  if (!positiveNumber(item.precioUnitario) || item.precioUnitario === 0) {
    errors.push("El precio unitario debe ser mayor que cero.")
  }
  return { valid: errors.length === 0, errors }
}

const validateAttachmentCreateInput = (
  input: PurchaseAttachmentCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.filename)) {
    errors.push("El nombre de archivo es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateSupplierCreateInput = (
  input: SupplierCreateInput,
): ValidationResult => {
  return validateSupplierInput(input)
}

export const validateSupplierUpdateInput = (
  input: SupplierUpdateInput,
): ValidationResult => {
  return validateSupplierInput(input, true)
}

export const validatePurchaseCreateInput = (
  input: PurchaseCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.proveedorId)) {
    errors.push("El proveedor es obligatorio.")
  }
  if (!nonEmpty(input.fecha) || !validDate(input.fecha)) {
    errors.push("La fecha de la compra no es válida.")
  }
  if (!nonEmpty(input.userId)) {
    errors.push("El usuario responsable de la compra es obligatorio.")
  }
  if (!input.productos || input.productos.length === 0) {
    errors.push("La compra debe incluir al menos un producto.")
  } else {
    input.productos.forEach((item) => {
      const result = validateProductItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (!positiveNumber(input.totalUnitario)) {
    errors.push("El total unitario debe ser mayor o igual a cero.")
  }
  if (!positiveNumber(input.totalAmount)) {
    errors.push("El total de la compra debe ser mayor o igual a cero.")
  }
  if (!input.currency) {
    errors.push("La moneda de la compra es obligatoria.")
  }
  if (input.exchangeRate !== undefined && !positiveNumber(input.exchangeRate)) {
    errors.push("La cotización debe ser mayor o igual a cero.")
  }
  if (input.discountTotal !== undefined && input.discountTotal < 0) {
    errors.push("El descuento total no puede ser negativo.")
  }
  if (input.taxTotal !== undefined && input.taxTotal < 0) {
    errors.push("El total de impuestos no puede ser negativo.")
  }
  if (input.extraCosts !== undefined && input.extraCosts < 0) {
    errors.push("Los gastos adicionales no pueden ser negativos.")
  }
  if (input.attachments) {
    input.attachments.forEach((attachment) => {
      const result = validateAttachmentCreateInput(attachment)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  return { valid: errors.length === 0, errors }
}

export const validatePurchaseUpdateInput = (
  input: PurchaseUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.fecha && !validDate(input.fecha)) {
    errors.push("La fecha de la compra no es válida.")
  }
  if (input.productos) {
    input.productos.forEach((item) => {
      const result = validateProductItem(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.totalUnitario !== undefined && input.totalUnitario < 0) {
    errors.push("El total unitario no puede ser negativo.")
  }
  if (input.totalAmount !== undefined && input.totalAmount < 0) {
    errors.push("El total de la compra no puede ser negativo.")
  }
  if (input.exchangeRate !== undefined && input.exchangeRate < 0) {
    errors.push("La cotización no puede ser negativa.")
  }
  if (input.discountTotal !== undefined && input.discountTotal < 0) {
    errors.push("El descuento total no puede ser negativo.")
  }
  if (input.taxTotal !== undefined && input.taxTotal < 0) {
    errors.push("El total de impuestos no puede ser negativo.")
  }
  if (input.extraCosts !== undefined && input.extraCosts < 0) {
    errors.push("Los gastos adicionales no pueden ser negativos.")
  }
  return { valid: errors.length === 0, errors }
}
