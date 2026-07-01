export type EquipmentStatus = "Nuevo" | "En revisión" | "Reparado" | "Entregado" | "Dado de baja"
export type PhysicalCondition = "Excelente" | "Bueno" | "Regular" | "Malo"
export type FunctionalCondition = "Operativo" | "No operativo" | "Parcial"

export interface EquipmentPhoto {
  id: string
  url: string
  altText?: string
  uploadedAt: string
}

export interface EquipmentAccessory {
  id: string
  name: string
  included: boolean
}

export interface EquipmentWarranty {
  id: string
  inicio: string
  fin: string
  descripcion?: string
}

export interface EquipmentHistoryItem {
  id: string
  fecha: string
  evento: string
  detalle?: string
  usuarioId?: string
}

export interface EquipmentAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface EquipmentEntity {
  id: string
  clienteId: string
  marca?: string
  modelo?: string
  imei?: string
  serialNumber?: string
  color?: string
  capacidad?: string
  estadoFisico?: PhysicalCondition
  estadoFuncional?: FunctionalCondition
  codigoInterno?: string
  codigoQR?: string
  codigoBarras?: string
  fechaIngreso: string
  fechaEntrega?: string
  fotos: EquipmentPhoto[]
  accesorios: EquipmentAccessory[]
  passwordProtected?: boolean
  passwordHint?: string
  cuentaGoogle?: string
  cuentaApple?: string
  observaciones?: string
  garantia?: EquipmentWarranty
  historial: EquipmentHistoryItem[]
  auditoria: EquipmentAuditEntry[]
  reparaciones?: string[]
  createdAt: string
  updatedAt: string
}

export interface EquipmentCreateInput {
  clienteId: string
  marca?: string
  modelo?: string
  imei?: string
  serialNumber?: string
  color?: string
  capacidad?: string
  estadoFisico?: PhysicalCondition
  estadoFuncional?: FunctionalCondition
  codigoInterno?: string
  codigoQR?: string
  codigoBarras?: string
  fechaIngreso: string
  fechaEntrega?: string
  fotos?: EquipmentPhoto[]
  accesorios?: EquipmentAccessory[]
  passwordProtected?: boolean
  passwordHint?: string
  cuentaGoogle?: string
  cuentaApple?: string
  observaciones?: string
  garantia?: EquipmentWarranty
  historial?: EquipmentHistoryItem[]
  auditoria?: EquipmentAuditEntry[]
  reparaciones?: string[]
}

export type EquipmentUpdateInput = Partial<Omit<EquipmentEntity, "id" | "clienteId" | "createdAt" | "updatedAt">>
