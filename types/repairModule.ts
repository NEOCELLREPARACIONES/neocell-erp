export type RepairStatus =
  | "Creada"
  | "En revisión"
  | "Pendiente de aprobación"
  | "En reparación"
  | "Pendiente de retiro"
  | "Entregada"
  | "Cancelada"
  | "Finalizada"

export type RepairPriority = "Baja" | "Media" | "Alta" | "Urgente"

export type RepairProcedure =
  | "Cambio de módulo"
  | "Cambio de batería"
  | "Cambio de pin de carga"
  | "Cambio de placa de carga"
  | "Cambio de micrófono"
  | "Cambio de auricular"
  | "Cambio de cámara"
  | "Cambio de tapa trasera"
  | "Cambio de vidrio"
  | "Microsoldadura"
  | "Software"
  | "Desbloqueo"
  | "Actualización"
  | "Formateo"
  | "Eliminación de cuenta Google"
  | "Eliminación de cuenta Apple"
  | "Recuperación de datos"
  | "Pasaje de datos de un celular a otro"
  | "Configuración de equipo nuevo"
  | "Diagnóstico"
  | "Limpieza interna"
  | "Mantenimiento preventivo"
  | "Reparación personalizada"

export interface RepairProcedureItem {
  id: string
  procedure: RepairProcedure
  customDescription?: string
  quantity?: number
}

export interface RepairPartUsage {
  id: string
  productoId: string
  nombre?: string
  cantidad: number
  precioUnitario?: number
}

export interface RepairPhoto {
  id: string
  url: string
  type: "before" | "after" | "diagnostico"
  uploadedAt: string
}

export interface RepairVideo {
  id: string
  url: string
  type: "before" | "after" | "diagnostico"
  uploadedAt: string
}

export interface RepairAttachment {
  id: string
  name: string
  url: string
  contentType: string
  uploadedAt: string
}

export interface RepairSignature {
  signedAt: string
  signerId: string
  method?: "firma-electronica" | "firma-ocular" | "otro"
  metadata?: string
}

export interface WhatsAppMessage {
  id: string
  direction: "outgoing" | "incoming"
  body: string
  status: "sent" | "delivered" | "failed" | "received"
  timestamp: string
}

export interface RepairHistoryItem {
  id: string
  fecha: string
  evento: string
  detalle?: string
  usuarioId?: string
}

export interface RepairAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface RepairOrderEntity {
  id: string
  orderNumber: string
  clienteId: string
  equipoId: string
  technicianId?: string
  status: RepairStatus
  priority: RepairPriority
  fechaIngreso: string
  fechaPrometidaRetiro?: string
  fechaEstimadaEntrega?: string
  fechaRealEntrega?: string
  diagnostico?: string
  presupuesto?: number
  manoObra?: number
  repuestos: RepairPartUsage[]
  tiempoEstimadoHoras?: number
  tiempoRealHoras?: number
  garantiaId?: string
  garantiaDescripcion?: string
  fotos: RepairPhoto[]
  videos: RepairVideo[]
  attachments: RepairAttachment[]
  firmaCliente?: RepairSignature
  firmaTecnico?: RepairSignature
  historial: RepairHistoryItem[]
  auditoria: RepairAuditEntry[]
  procedimientos: RepairProcedureItem[]
  whatsappMessages: WhatsAppMessage[]
  inventoryReservationId?: string
  cajaEntryId?: string
  ventaId?: string
  aiRecommendations: string[]
  createdAt: string
  updatedAt: string
}

export interface RepairCreateInput {
  clienteId: string
  equipoId: string
  technicianId?: string
  status: RepairStatus
  priority: RepairPriority
  fechaIngreso: string
  fechaPrometidaRetiro?: string
  fechaEstimadaEntrega?: string
  fechaRealEntrega?: string
  diagnostico?: string
  presupuesto?: number
  manoObra?: number
  repuestos?: RepairPartUsage[]
  tiempoEstimadoHoras?: number
  tiempoRealHoras?: number
  garantiaId?: string
  garantiaDescripcion?: string
  fotos?: RepairPhoto[]
  videos?: RepairVideo[]
  attachments?: RepairAttachment[]
  firmaCliente?: RepairSignature
  firmaTecnico?: RepairSignature
  historial?: RepairHistoryItem[]
  auditoria?: RepairAuditEntry[]
  procedimientos?: RepairProcedureItem[]
  whatsappMessages?: WhatsAppMessage[]
  inventoryReservationId?: string
  cajaEntryId?: string
  ventaId?: string
  aiRecommendations?: string[]
}

export type RepairUpdateInput = Partial<
  Omit<RepairOrderEntity, "id" | "orderNumber" | "createdAt" | "updatedAt">
>

export interface RepairCatalogItem {
  code: string
  name: RepairProcedure
  description?: string
}

export const repairCatalog: RepairCatalogItem[] = [
  { code: "RX-01", name: "Cambio de módulo" },
  { code: "RX-02", name: "Cambio de batería" },
  { code: "RX-03", name: "Cambio de pin de carga" },
  { code: "RX-04", name: "Cambio de placa de carga" },
  { code: "RX-05", name: "Cambio de micrófono" },
  { code: "RX-06", name: "Cambio de auricular" },
  { code: "RX-07", name: "Cambio de cámara" },
  { code: "RX-08", name: "Cambio de tapa trasera" },
  { code: "RX-09", name: "Cambio de vidrio" },
  { code: "RX-10", name: "Microsoldadura" },
  { code: "RX-11", name: "Software" },
  { code: "RX-12", name: "Desbloqueo" },
  { code: "RX-13", name: "Actualización" },
  { code: "RX-14", name: "Formateo" },
  { code: "RX-15", name: "Eliminación de cuenta Google" },
  { code: "RX-16", name: "Eliminación de cuenta Apple" },
  { code: "RX-17", name: "Recuperación de datos" },
  { code: "RX-18", name: "Pasaje de datos de un celular a otro" },
  { code: "RX-19", name: "Configuración de equipo nuevo" },
  { code: "RX-20", name: "Diagnóstico" },
  { code: "RX-21", name: "Limpieza interna" },
  { code: "RX-22", name: "Mantenimiento preventivo" },
  { code: "RX-23", name: "Reparación personalizada" },
]
