export type ClientStatus = "Activo" | "Inactivo" | "Prospecto"

export interface ClientPhone {
  id: string
  number: string
  type: "principal" | "secundario" | "whatsapp" | "otro"
  isWhatsapp: boolean
}

export interface ClientEmail {
  id: string
  email: string
  type: "principal" | "secundario"
}

export interface ClientAddress {
  street: string
  city: string
  state?: string
  postalCode?: string
  country?: string
}

export interface ClientAttachment {
  id: string
  name: string
  url: string
  contentType: string
  uploadedAt: string
}

export interface ClientEquipment {
  id: string
  serial?: string
  marca?: string
  modelo?: string
  descripcion?: string
}

export interface RepairHistoryItem {
  id: string
  equipoId: string
  reparacionId: string
  estado: string
  nota?: string
  fecha: string
}

export interface PurchaseHistoryItem {
  id: string
  proveedor?: string
  total: number
  fecha: string
}

export interface WarrantyItem {
  id: string
  equipoId?: string
  reparacionId?: string
  inicio: string
  fin: string
  descripcion?: string
}

export interface AuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface ClientEntity {
  id: string
  name: string
  company: string
  status: ClientStatus
  primaryEmail: string
  primaryPhone: string
  whatsapp?: string
  phones: ClientPhone[]
  emails: ClientEmail[]
  address?: ClientAddress
  notes?: string
  equipos: ClientEquipment[]
  historialReparaciones: RepairHistoryItem[]
  historialCompras: PurchaseHistoryItem[]
  garantias: WarrantyItem[]
  attachments: ClientAttachment[]
  labels: string[]
  audit: AuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface ClientCreateInput {
  name: string
  company: string
  primaryEmail: string
  primaryPhone: string
  status: ClientStatus
  whatsapp?: string
  phones?: ClientPhone[]
  emails?: ClientEmail[]
  address?: ClientAddress
  notes?: string
  equipos?: ClientEquipment[]
  historialReparaciones?: RepairHistoryItem[]
  historialCompras?: PurchaseHistoryItem[]
  garantias?: WarrantyItem[]
  attachments?: ClientAttachment[]
  labels?: string[]
  audit?: AuditEntry[]
}

export type ClientUpdateInput = Partial<Omit<ClientEntity, "id" | "createdAt" | "updatedAt">>
