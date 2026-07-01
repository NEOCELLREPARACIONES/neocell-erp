export type CashRegisterStatus = "Abierta" | "Cerrada" | "En arqueo" | "Suspendida"

export type CashMovementType =
  | "Ingreso"
  | "Egreso"
  | "Venta"
  | "Compra"
  | "Devolución"
  | "Ajuste"
  | "Gasto"

export type CajaPaymentMethod =
  | "Efectivo"
  | "Transferencia"
  | "Debito"
  | "Credito"
  | "FasCred"
  | "Criptomonedas"

export type CashLoanStatus = "Activo" | "Vencido" | "Cancelado" | "Parcial"
export type CashLoanParty = "David" | "NeoCell" | "Otro"

export type CashAuditEntry = {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export type CashScheduleSegment = {
  label: string
  start: string
  end: string
}

export type CashRegisterSchedule = CashScheduleSegment[]

export type CashMovementEntity = {
  id: string
  sessionId: string
  type: CashMovementType
  amount: number
  paymentMethod: CajaPaymentMethod
  fecha: string
  referencia?: string
  categoria?: string
  observaciones?: string
  userId: string
  relatedVentaId?: string
  relatedCompraId?: string
  relatedDevolucionId?: string
  relatedAjusteId?: string
  createdAt: string
  updatedAt: string
  auditoria: CashAuditEntry[]
}

export type CashRegisterSessionEntity = {
  id: string
  registerName?: string
  status: CashRegisterStatus
  openedAt: string
  closedAt?: string
  aperturaAutomatica: boolean
  initialBalance: number
  currentBalance: number
  finalBalance?: number
  arqueoBalance?: number
  observaciones?: string
  userId: string
  movements: CashMovementEntity[]
  schedule: CashRegisterSchedule
  auditoria: CashAuditEntry[]
  createdAt: string
  updatedAt: string
}

export type CashLoanEntity = {
  id: string
  borrower: CashLoanParty
  amount: number
  moneda?: string
  fechaPrestamo: string
  fechaDevolucion?: string
  status: CashLoanStatus
  observaciones?: string
  userId: string
  relatedMovementId?: string
  createdAt: string
  updatedAt: string
}

export type CashRegisterOpenInput = {
  registerName?: string
  aperturaAutomatica?: boolean
  initialBalance: number
  fecha: string
  userId: string
  observaciones?: string
  schedule?: CashRegisterSchedule
}

export type CashRegisterCloseInput = {
  closedAt?: string
  finalBalance: number
  observaciones?: string
}

export type CashRegisterArqueoInput = {
  arqueoBalance: number
  notas?: string
  fecha: string
}

export type CashMovementCreateInput = {
  sessionId: string
  type: CashMovementType
  amount: number
  paymentMethod: CajaPaymentMethod
  fecha: string
  referencia?: string
  categoria?: string
  observaciones?: string
  userId: string
  relatedVentaId?: string
  relatedCompraId?: string
  relatedDevolucionId?: string
  relatedAjusteId?: string
}

export type CashMovementUpdateInput = Partial<
  Omit<CashMovementEntity, "id" | "sessionId" | "createdAt" | "updatedAt" | "auditoria">
>

export type CashLoanCreateInput = {
  borrower: CashLoanParty
  amount: number
  moneda?: string
  fechaPrestamo: string
  fechaDevolucion?: string
  status: CashLoanStatus
  observaciones?: string
  userId: string
  relatedMovementId?: string
}

export type CashLoanUpdateInput = Partial<
  Omit<CashLoanEntity, "id" | "createdAt" | "updatedAt">
>

export type CashLoanReturnInput = {
  fechaDevolucion: string
  observaciones?: string
}

export type CashRegisterSummary = {
  session: CashRegisterSessionEntity
  totalIngresos: number
  totalEgresos: number
  balanceNeto: number
  movimientoCount: number
}
