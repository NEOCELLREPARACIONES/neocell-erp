import type {
  InventoryProductCreateInput,
  InventoryProductUpdateInput,
  InventoryBulkPriceUpdate,
  InventoryCsvRecord,
} from "@/types/inventoryModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const numericPositive = (value?: number) => value === undefined || value >= 0
const isBooleanString = (value?: string) => value === "Si" || value === "No"

export const validateProductCreateInput = (
  input: InventoryProductCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.codigoInterno)) {
    errors.push("El código interno es obligatorio.")
  }
  if (!nonEmpty(input.nombre)) {
    errors.push("El nombre del producto es obligatorio.")
  }
  if (!nonEmpty(input.fechaIngreso) || Number.isNaN(Date.parse(input.fechaIngreso))) {
    errors.push("La fecha de ingreso no es válida.")
  }
  if (input.precioCosto !== undefined && !numericPositive(input.precioCosto)) {
    errors.push("El precio de costo debe ser un número mayor o igual a cero.")
  }
  if (input.precioUSD !== undefined && !numericPositive(input.precioUSD)) {
    errors.push("El precio en dólares debe ser un número mayor o igual a cero.")
  }
  if (input.cotizacionUSD !== undefined && !numericPositive(input.cotizacionUSD)) {
    errors.push("La cotización USD debe ser un número mayor o igual a cero.")
  }
  if (input.stockActual !== undefined && !Number.isInteger(input.stockActual)) {
    errors.push("El stock actual debe ser un entero.")
  }
  if (input.stockMinimo !== undefined && !Number.isInteger(input.stockMinimo)) {
    errors.push("El stock mínimo debe ser un entero.")
  }
  if (input.stockReservado !== undefined && !Number.isInteger(input.stockReservado)) {
    errors.push("El stock reservado debe ser un entero.")
  }
  if (input.visibleWeb !== undefined && !isBooleanString(input.visibleWeb)) {
    errors.push("Visible en la web debe ser 'Si' o 'No'.")
  }
  if (input.estado !== undefined && input.estado !== "Activo" && input.estado !== "Inactivo") {
    errors.push("El estado debe ser 'Activo' o 'Inactivo'.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateProductUpdateInput = (
  input: InventoryProductUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.precioCosto !== undefined && !numericPositive(input.precioCosto)) {
    errors.push("El precio de costo debe ser un número mayor o igual a cero.")
  }
  if (input.precioUSD !== undefined && !numericPositive(input.precioUSD)) {
    errors.push("El precio en dólares debe ser un número mayor o igual a cero.")
  }
  if (input.cotizacionUSD !== undefined && !numericPositive(input.cotizacionUSD)) {
    errors.push("La cotización USD debe ser un número mayor o igual a cero.")
  }
  if (input.stockActual !== undefined && !Number.isInteger(input.stockActual)) {
    errors.push("El stock actual debe ser un entero.")
  }
  if (input.stockMinimo !== undefined && !Number.isInteger(input.stockMinimo)) {
    errors.push("El stock mínimo debe ser un entero.")
  }
  if (input.stockReservado !== undefined && !Number.isInteger(input.stockReservado)) {
    errors.push("El stock reservado debe ser un entero.")
  }
  if (input.visibleWeb !== undefined && !isBooleanString(input.visibleWeb)) {
    errors.push("Visible en la web debe ser 'Si' o 'No'.")
  }
  if (input.estado !== undefined && input.estado !== "Activo" && input.estado !== "Inactivo") {
    errors.push("El estado debe ser 'Activo' o 'Inactivo'.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateBulkPriceUpdate = (
  inputs: InventoryBulkPriceUpdate[],
): ValidationResult => {
  const errors: string[] = []
  inputs.forEach((item) => {
    if (!item.id) {
      errors.push("Cada actualización de precio debe incluir un id de producto.")
    }
    if (item.precioCosto !== undefined && !numericPositive(item.precioCosto)) {
      errors.push("El precio de costo debe ser mayor o igual a cero.")
    }
    if (item.precioUSD !== undefined && !numericPositive(item.precioUSD)) {
      errors.push("El precio USD debe ser mayor o igual a cero.")
    }
  })
  return { valid: errors.length === 0, errors }
}

export const parseCsvRecord = (
  record: InventoryCsvRecord,
): InventoryProductCreateInput => {
  return {
    codigoInterno: record.codigoInterno,
    codigoBarras: record.codigoBarras,
    codigoQR: record.codigoQR,
    nombre: record.nombre,
    descripcion: record.descripcion,
    categoriaId: record.categoriaId,
    subcategoriaId: record.subcategoriaId,
    marca: record.marca,
    modeloCompatible: record.modeloCompatible,
    proveedorPrincipalId: record.proveedorPrincipalId,
    precioCosto: record.precioCosto ? Number(record.precioCosto) : undefined,
    precioUSD: record.precioUSD ? Number(record.precioUSD) : undefined,
    cotizacionUSD: record.cotizacionUSD ? Number(record.cotizacionUSD) : undefined,
    stockActual: record.stockActual ? Number(record.stockActual) : undefined,
    stockMinimo: record.stockMinimo ? Number(record.stockMinimo) : undefined,
    stockReservado: record.stockReservado ? Number(record.stockReservado) : undefined,
    visibleWeb: record.visibleWeb as "Si" | "No" | undefined,
    estado: record.estado as "Activo" | "Inactivo" | undefined,
    fechaIngreso: new Date().toISOString(),
    fechaActualizacion: new Date().toISOString(),
  }
}
