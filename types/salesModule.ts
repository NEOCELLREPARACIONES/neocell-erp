export type SaleStatus = "Pendiente" | "Pagada" | "Anulada" | "Comprometida"
export type PaymentMethod =
  | "Efectivo"
  | "Transferencia"
  | "Debito"
  | "Credito"
  | "FasCred"
  | "Criptomonedas"
  | "Pago pendiente"
  | "Compromete pago"

export type PaymentState = "Sin pagar" | "Parcial" | "Pagado" | "Vencido"

export interface SaleProductItem {
  id: string
  productoId: string
  nombre?: string
  cantidad: number
  precioCosto?: number
  precioVenta: number
  descuento?: number
  impuestos?: number
  gananciaPorProducto?: number
}

export interface SalePaymentHistoryItem {
  id: string
  method: PaymentMethod
  amount: number
  fecha: string
  status: PaymentState
  referencia?: string
  nota?: string
}

export interface SaleAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface SaleOrderEntity {
  id: string
  saleNumber: string
  clienteId?: string
  vendorId?: string
  fecha: string
  status: SaleStatus
  productos: SaleProductItem[]
  totalCosto?: number
  totalVenta: number
  totalGanancia?: number
  descuentoTotal?: number
  impuestosTotal?: number
  observaciones?: string
  paymentMethod: PaymentMethod
  paymentState: PaymentState
  fechaCompromisoPago?: string
  fechaCobro?: string
  paymentHistory: SalePaymentHistoryItem[]
  codigoBarras?: string
  codigoQR?: string
  reparacionId?: string
  ticketId?: string
  facturaId?: string
  whatsappMessageId?: string
  auditoria: SaleAuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface SaleCreateInput {
  clienteId?: string
  vendorId?: string
  fecha: string
  status: SaleStatus
  productos: SaleProductItem[]
  totalCosto?: number
  totalVenta: number
  totalGanancia?: number
  descuentoTotal?: number
  impuestosTotal?: number
  observaciones?: string
  paymentMethod: PaymentMethod
  paymentState: PaymentState
  fechaCompromisoPago?: string
  fechaCobro?: string
  paymentHistory?: SalePaymentHistoryItem[]
  codigoBarras?: string
  codigoQR?: string
  reparacionId?: string
  ticketId?: string
  facturaId?: string
  whatsappMessageId?: string
  auditoria?: SaleAuditEntry[]
}

export type SaleUpdateInput = Partial<
  Omit<SaleOrderEntity, "id" | "saleNumber" | "createdAt" | "updatedAt">
>
