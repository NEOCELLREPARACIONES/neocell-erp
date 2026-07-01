export type Currency = "ARS" | "USD" | "CRYPTO"
export type ProductStatus = "Activo" | "Inactivo"
export type Visibility = "Si" | "No"

export interface SupplierReference {
  id: string
  name: string
  contactEmail?: string
  contactPhone?: string
}

export interface ProductCategory {
  id: string
  name: string
  parentCategoryId?: string
}

export interface ProductLocation {
  warehouse?: string
  aisle?: string
  shelf?: string
  bin?: string
}

export interface ProductMovement {
  id: string
  type: "Ingreso" | "Egreso" | "Reserva" | "Ajuste"
  quantity: number
  date: string
  reason?: string
  referenceId?: string
  userId?: string
}

export interface InventoryAuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  userId: string
  timestamp: string
  details?: string
}

export interface InventoryProduct {
  id: string
  codigoInterno: string
  codigoBarras?: string
  codigoQR?: string
  nombre: string
  descripcion?: string
  descripcionIA?: string
  categoriaId?: string
  subcategoriaId?: string
  marca?: string
  modeloCompatible?: string
  proveedorPrincipalId?: string
  proveedoresAlternativos: SupplierReference[]
  precioCosto?: number
  precioUSD?: number
  cotizacionUSD?: number
  precioEfectivo?: number
  precioTransferencia?: number
  precioDebito?: number
  precioCredito?: number
  precioFasCred?: number
  precioCripto?: number
  gananciaAutomatica?: number
  margenGanancia?: number
  stockActual: number
  stockMinimo?: number
  stockReservado: number
  ubicacion?: ProductLocation
  estante?: string
  visibleWeb: Visibility
  estado: ProductStatus
  fechaIngreso: string
  fechaActualizacion: string
  movimientos: ProductMovement[]
  auditoria: InventoryAuditEntry[]
  createdAt: string
  updatedAt: string
}

export interface InventoryProductCreateInput {
  codigoInterno: string
  codigoBarras?: string
  codigoQR?: string
  nombre: string
  descripcion?: string
  descripcionIA?: string
  categoriaId?: string
  subcategoriaId?: string
  marca?: string
  modeloCompatible?: string
  proveedorPrincipalId?: string
  proveedoresAlternativos?: SupplierReference[]
  precioCosto?: number
  precioUSD?: number
  cotizacionUSD?: number
  precioEfectivo?: number
  precioTransferencia?: number
  precioDebito?: number
  precioCredito?: number
  precioFasCred?: number
  precioCripto?: number
  gananciaAutomatica?: number
  margenGanancia?: number
  stockActual?: number
  stockMinimo?: number
  stockReservado?: number
  ubicacion?: ProductLocation
  estante?: string
  visibleWeb?: Visibility
  estado?: ProductStatus
  fechaIngreso: string
  fechaActualizacion?: string
  movimientos?: ProductMovement[]
  auditoria?: InventoryAuditEntry[]
}

export interface InventoryProductPriceUpdate {
  precioCosto?: number
  precioUSD?: number
  cotizacionUSD?: number
  precioEfectivo?: number
  precioTransferencia?: number
  precioDebito?: number
  precioCredito?: number
  precioFasCred?: number
  precioCripto?: number
  gananciaAutomatica?: number
  margenGanancia?: number
}

export type InventoryProductUpdateInput = Partial<
  Omit<InventoryProduct, "id" | "createdAt" | "updatedAt" | "codigoInterno" | "fechaIngreso">
>

export interface InventoryBulkPriceUpdate {
  id: string
  precioCosto?: number
  precioUSD?: number
  cotizacionUSD?: number
  precioEfectivo?: number
  precioTransferencia?: number
  precioDebito?: number
  precioCredito?: number
  precioFasCred?: number
  precioCripto?: number
}

export interface InventoryCsvRecord {
  codigoInterno: string
  codigoBarras?: string
  codigoQR?: string
  nombre: string
  descripcion?: string
  categoriaId?: string
  subcategoriaId?: string
  marca?: string
  modeloCompatible?: string
  proveedorPrincipalId?: string
  precioCosto?: string
  precioUSD?: string
  cotizacionUSD?: string
  stockActual?: string
  stockMinimo?: string
  stockReservado?: string
  visibleWeb?: string
  estado?: string
}
