import type {
  EquipmentCreateInput,
  EquipmentUpdateInput,
  EquipmentHistoryItem,
  EquipmentAccessory,
  EquipmentPhoto,
  EquipmentWarranty,
} from "@/types/equipmentModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmptyString = (value?: string) => Boolean(value && value.trim().length > 0)
const imeiPattern = /^[0-9A-Fa-f]{14,16}$/
const serialPattern = /^[A-Za-z0-9\-]+$/

const validatePhoto = (photo: EquipmentPhoto): ValidationResult => {
  const errors: string[] = []
  if (!nonEmptyString(photo.url)) {
    errors.push("La foto debe contener una URL válida.")
  }
  return { valid: errors.length === 0, errors }
}

const validateAccessory = (accessory: EquipmentAccessory): ValidationResult => {
  const errors: string[] = []
  if (!nonEmptyString(accessory.name)) {
    errors.push("El accesorio debe tener un nombre.")
  }
  return { valid: errors.length === 0, errors }
}

const validateWarranty = (warranty: EquipmentWarranty): ValidationResult => {
  const errors: string[] = []
  if (!nonEmptyString(warranty.inicio)) {
    errors.push("La fecha de inicio de la garantía es obligatoria.")
  }
  if (!nonEmptyString(warranty.fin)) {
    errors.push("La fecha de fin de la garantía es obligatoria.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateEquipmentCreateInput = (
  input: EquipmentCreateInput,
): ValidationResult => {
  const errors: string[] = []

  if (!nonEmptyString(input.clienteId)) {
    errors.push("El cliente propietario es obligatorio.")
  }
  if (!nonEmptyString(input.fechaIngreso)) {
    errors.push("La fecha de ingreso es obligatoria.")
  }
  if (input.imei && !imeiPattern.test(input.imei)) {
    errors.push("El IMEI debe ser un código válido de 14 a 16 caracteres hexadecimales.")
  }
  if (input.serialNumber && !serialPattern.test(input.serialNumber)) {
    errors.push("El número de serie contiene caracteres inválidos.")
  }
  if (input.fotos) {
    input.fotos.forEach((photo) => {
      const result = validatePhoto(photo)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.accesorios) {
    input.accesorios.forEach((accessory) => {
      const result = validateAccessory(accessory)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.garantia) {
    const result = validateWarranty(input.garantia)
    if (!result.valid) errors.push(...result.errors)
  }

  return { valid: errors.length === 0, errors }
}

export const validateEquipmentUpdateInput = (
  input: EquipmentUpdateInput,
): ValidationResult => {
  const errors: string[] = []

  if (input.imei && !imeiPattern.test(input.imei)) {
    errors.push("El IMEI debe ser un código válido de 14 a 16 caracteres hexadecimales.")
  }
  if (input.serialNumber && !serialPattern.test(input.serialNumber)) {
    errors.push("El número de serie contiene caracteres inválidos.")
  }
  if (input.fotos) {
    input.fotos.forEach((photo) => {
      const result = validatePhoto(photo)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.accesorios) {
    input.accesorios.forEach((accessory) => {
      const result = validateAccessory(accessory)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.garantia) {
    const result = validateWarranty(input.garantia)
    if (!result.valid) errors.push(...result.errors)
  }

  return { valid: errors.length === 0, errors }
}
