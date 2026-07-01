export type SupplierStatus = "Activo" | "Inactivo"
export type FiscalCondition = "Responsable Inscripto" | "Monotributista" | "Exento" | "Consumidor Final" | "No Responsable"
export type PurchaseStatus = "Pendiente" | "Recibida" | "Cancelada"
export type Currency = "ARS" | "USD"

export interface SupplierAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface SupplierEntity {
  id: string
  codigoInterno: string
  razonSocial: string
  nombreComercial?: string
  cuit: string
  condicionFiscal: FiscalCondition
  contacto?: string
  telefono?: string
  whatsapp?: string
  email?: string
  direccion?: string
  ciudad?: string
  provincia?: string
  pais?: string
  observaciones?: string
  estado: SupplierStatus
  auditoria: SupplierAuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface SupplierCreateInput {
  codigoInterno: string
  razonSocial: string
  nombreComercial?: string
  cuit: string
  condicionFiscal: FiscalCondition
  contacto?: string
  telefono?: string
  whatsapp?: string
  email?: string
  direccion?: string
  ciudad?: string
  provincia?: string
  pais?: string
  observaciones?: string
  estado?: SupplierStatus
  auditoria?: SupplierAuditEntry[]
}

export type SupplierUpdateInput = Partial<
  Omit<SupplierEntity, "id" | "createdAt" | "updatedAt" | "auditoria">
>

export interface PurchaseProductItem {
  id: string
  productoId: string
  nombre?: string
  cantidad: number
  precioUnitario: number
  subtotal?: number
}

export interface PurchaseAttachment {
  id: string
  filename: string
  url?: string
  uploadedAt: string
  description?: string
}

export interface PurchaseAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface PurchaseEntity {
  id: string
  purchaseNumber: string
  proveedorId: string
  fecha: string
  userId: string
  productos: PurchaseProductItem[]
  totalUnitario: number
  totalAmount: number
  currency: Currency
  exchangeRate?: number
  discountTotal?: number
  taxTotal?: number
  extraCosts?: number
  status: PurchaseStatus
  observaciones?: string
  attachments: PurchaseAttachment[]
  auditoria: PurchaseAuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface PurchaseCreateInput {
  proveedorId: string
  fecha: string
  userId: string
  productos: PurchaseProductItem[]
  totalUnitario: number
  totalAmount: number
  currency: Currency
  exchangeRate?: number
  discountTotal?: number
  taxTotal?: number
  extraCosts?: number
  status: PurchaseStatus
  observaciones?: string
  attachments?: PurchaseAttachment[]
  auditoria?: PurchaseAuditEntry[]
}

export type PurchaseUpdateInput = Partial<
  Omit<PurchaseEntity, "id" | "purchaseNumber" | "createdAt" | "updatedAt" | "attachments" | "auditoria">
>

export type PurchaseAttachmentCreateInput = Omit<PurchaseAttachment, "id" | "uploadedAt">
