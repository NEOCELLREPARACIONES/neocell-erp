import { db } from "./db"
import type {
  SaleOrderEntity,
  SaleCreateInput,
  SaleUpdateInput,
  SalePaymentHistoryItem,
  SaleAuditEntry,
} from "@/types/salesModule"

const salesStore: SaleOrderEntity[] = []

function generateId() {
  return `sale_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

function generateSaleNumber(): string {
  const count = salesStore.length + 1
  return `SV-${String(count).padStart(8, "0")}`
}

export const getAllSales = async (): Promise<SaleOrderEntity[]> => {
  return salesStore
}

export const getSaleById = async (id: string): Promise<SaleOrderEntity | null> => {
  return salesStore.find((sale) => sale.id === id) ?? null
}

export const getSaleByNumber = async (
  saleNumber: string,
): Promise<SaleOrderEntity | null> => {
  return salesStore.find((sale) => sale.saleNumber === saleNumber) ?? null
}

export const createSale = async (
  input: SaleCreateInput,
): Promise<SaleOrderEntity> => {
  const now = new Date().toISOString()
  const totalCosto = input.totalCosto ?? input.productos.reduce((sum, item) => sum + (item.precioCosto ?? 0) * item.cantidad, 0)
  const totalGanancia = input.totalGanancia ?? input.productos.reduce((sum, item) => sum + ((item.precioVenta - (item.precioCosto ?? 0) - (item.descuento ?? 0) + (item.impuestos ?? 0)) * item.cantidad), 0)
  const sale: SaleOrderEntity = {
    id: generateId(),
    saleNumber: generateSaleNumber(),
    clienteId: input.clienteId,
    vendorId: input.vendorId,
    fecha: input.fecha,
    status: input.status,
    productos: input.productos,
    totalCosto,
    totalVenta: input.totalVenta,
    totalGanancia,
    descuentoTotal: input.descuentoTotal,
    impuestosTotal: input.impuestosTotal,
    observaciones: input.observaciones,
    paymentMethod: input.paymentMethod,
    paymentState: input.paymentState,
    fechaCompromisoPago: input.fechaCompromisoPago,
    fechaCobro: input.fechaCobro,
    paymentHistory: input.paymentHistory ?? [],
    codigoBarras: input.codigoBarras,
    codigoQR: input.codigoQR,
    reparacionId: input.reparacionId,
    ticketId: input.ticketId,
    facturaId: input.facturaId,
    whatsappMessageId: input.whatsappMessageId,
    auditoria: input.auditoria ?? [],
    createdAt: now,
    updatedAt: now,
  }
  salesStore.push(sale)
  return sale
}

export const updateSale = async (
  id: string,
  updates: SaleUpdateInput,
): Promise<SaleOrderEntity | null> => {
  const sale = await getSaleById(id)
  if (!sale) return null
  const updated: SaleOrderEntity = {
    ...sale,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = salesStore.findIndex((item) => item.id === id)
  if (index >= 0) {
    salesStore[index] = updated
  }
  return updated
}

export const deleteSale = async (id: string): Promise<boolean> => {
  const index = salesStore.findIndex((sale) => sale.id === id)
  if (index < 0) return false
  salesStore.splice(index, 1)
  return true
}

export const addPaymentHistory = async (
  id: string,
  payment: SalePaymentHistoryItem,
): Promise<SaleOrderEntity | null> => {
  const sale = await getSaleById(id)
  if (!sale) return null
  sale.paymentHistory = [...sale.paymentHistory, payment]
  sale.updatedAt = new Date().toISOString()
  return sale
}

export const addAuditEntry = async (
  id: string,
  audit: SaleAuditEntry,
): Promise<SaleOrderEntity | null> => {
  const sale = await getSaleById(id)
  if (!sale) return null
  sale.auditoria = [...sale.auditoria, audit]
  sale.updatedAt = new Date().toISOString()
  return sale
}

export const searchSalesByBarcodeOrQr = async (
  code: string,
): Promise<SaleOrderEntity[]> => {
  const normalized = code.trim().toLowerCase()
  return salesStore.filter((sale) =>
    [sale.codigoBarras, sale.codigoQR]
      .filter((value): value is string => typeof value === "string" && value.length > 0)
      .some((value) => value.toLowerCase().includes(normalized)),
  )
}

export const dbSales = db
