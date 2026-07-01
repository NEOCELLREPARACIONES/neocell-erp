export type EmployeeStatus = "Activo" | "Inactivo"
export type EmployeeRole =
  | "Administrador"
  | "Tecnico"
  | "Vendedor"
  | "Supervisor"
  | "Operativo"
  | "Administrativo"

export type EmployeeActionType =
  | "Reparacion"
  | "Venta"
  | "AperturaCaja"
  | "CierreCaja"
  | "Stock"
  | "Precio"
  | "Descuento"
  | "AccionImportante"

export interface EmployeeAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface EmployeeWorkScheduleSegment {
  id: string
  dayOfWeek: string
  start: string
  end: string
  branch?: string
  notes?: string
}

export interface EmployeePerformanceMetrics {
  totalRepairs?: number
  averageRepairTimeMinutes?: number
  totalSales?: number
  totalAuthorizedDiscounts?: number
  productivityScore?: number
  lastReviewDate?: string
}

export interface EmployeeActionRecord {
  id: string
  type: EmployeeActionType
  relatedId?: string
  description: string
  fecha: string
  userId: string
}

export interface EmployeeEntity {
  id: string
  codigoInterno: string
  nombre: string
  apellido: string
  dni: string
  fechaNacimiento: string
  telefono?: string
  whatsapp?: string
  email?: string
  direccion?: string
  fechaIngreso: string
  cargo: string
  role: EmployeeRole
  estado: EmployeeStatus
  sucursal?: string
  horariosTrabajo: EmployeeWorkScheduleSegment[]
  comisionVentas?: number
  comisionReparaciones?: number
  salario: number
  observaciones?: string
  fotografiaUrl?: string
  firmaDigitalUrl?: string
  reparacionesIds: string[]
  ventasIds: string[]
  cajaSessionIds: string[]
  stockChangeIds: string[]
  priceChangeIds: string[]
  authorizedDiscountIds: string[]
  actionRecords: EmployeeActionRecord[]
  performanceMetrics?: EmployeePerformanceMetrics
  auditoria: EmployeeAuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface EmployeeCreateInput {
  codigoInterno: string
  nombre: string
  apellido: string
  dni: string
  fechaNacimiento: string
  telefono?: string
  whatsapp?: string
  email?: string
  direccion?: string
  fechaIngreso: string
  cargo: string
  role: EmployeeRole
  estado: EmployeeStatus
  sucursal?: string
  horariosTrabajo?: EmployeeWorkScheduleSegment[]
  comisionVentas?: number
  comisionReparaciones?: number
  salario: number
  observaciones?: string
  fotografiaUrl?: string
  firmaDigitalUrl?: string
  reparacionesIds?: string[]
  ventasIds?: string[]
  cajaSessionIds?: string[]
  stockChangeIds?: string[]
  priceChangeIds?: string[]
  authorizedDiscountIds?: string[]
  actionRecords?: EmployeeActionRecord[]
  performanceMetrics?: EmployeePerformanceMetrics
  auditoria?: EmployeeAuditEntry[]
}

export type EmployeeUpdateInput = Partial<
  Omit<
    EmployeeEntity,
    "id" | "createdAt" | "updatedAt" | "actionRecords" | "auditoria"
  >
>

export interface EmployeeActionRecordCreateInput {
  type: EmployeeActionType
  relatedId?: string
  description: string
  fecha: string
  userId: string
}
