import { db } from "./db"
import type {
  PurchaseAttachmentCreateInput,
  PurchaseCreateInput,
  PurchaseEntity,
  PurchaseProductItem,
  PurchaseUpdateInput,
  PurchaseAuditEntry,
  SupplierCreateInput,
  SupplierEntity,
  SupplierUpdateInput,
  SupplierAuditEntry,
} from "@/types/proveedoresComprasModule"

const supplierStore: SupplierEntity[] = []
const purchaseStore: PurchaseEntity[] = []

function generateId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

function generatePurchaseNumber(): string {
  const count = purchaseStore.length + 1
  return `CO-${String(count).padStart(8, "0")}`
}

const calculateProductsTotal = (products: PurchaseProductItem[]) =>
  products.reduce((sum, item) => sum + item.precioUnitario * item.cantidad, 0)

export const getAllSuppliers = async (): Promise<SupplierEntity[]> => {
  return supplierStore
}

export const getSupplierById = async (
  id: string,
): Promise<SupplierEntity | null> => {
  return supplierStore.find((supplier) => supplier.id === id) ?? null
}

export const getSupplierByCode = async (
  codigoInterno: string,
): Promise<SupplierEntity | null> => {
  return supplierStore.find((supplier) => supplier.codigoInterno === codigoInterno) ?? null
}

export const createSupplier = async (
  input: SupplierCreateInput,
): Promise<SupplierEntity> => {
  const now = new Date().toISOString()
  const supplier: SupplierEntity = {
    id: generateId("prov"),
    codigoInterno: input.codigoInterno,
    razonSocial: input.razonSocial,
    nombreComercial: input.nombreComercial,
    cuit: input.cuit,
    condicionFiscal: input.condicionFiscal,
    contacto: input.contacto,
    telefono: input.telefono,
    whatsapp: input.whatsapp,
    email: input.email,
    direccion: input.direccion,
    ciudad: input.ciudad,
    provincia: input.provincia,
    pais: input.pais,
    observaciones: input.observaciones,
    estado: input.estado ?? "Activo",
    auditoria: input.auditoria ?? [],
    createdAt: now,
    updatedAt: now,
  }

  supplierStore.push(supplier)
  return supplier
}

export const updateSupplier = async (
  id: string,
  updates: SupplierUpdateInput,
): Promise<SupplierEntity | null> => {
  const supplier = await getSupplierById(id)
  if (!supplier) return null
  const updated: SupplierEntity = {
    ...supplier,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = supplierStore.findIndex((item) => item.id === id)
  if (index >= 0) supplierStore[index] = updated
  return updated
}

export const deleteSupplier = async (id: string): Promise<boolean> => {
  const index = supplierStore.findIndex((supplier) => supplier.id === id)
  if (index < 0) return false
  supplierStore.splice(index, 1)
  return true
}

export const getAllPurchases = async (): Promise<PurchaseEntity[]> => {
  return purchaseStore
}

export const getPurchaseById = async (
  id: string,
): Promise<PurchaseEntity | null> => {
  return purchaseStore.find((purchase) => purchase.id === id) ?? null
}

export const getPurchaseByNumber = async (
  purchaseNumber: string,
): Promise<PurchaseEntity | null> => {
  return purchaseStore.find((purchase) => purchase.purchaseNumber === purchaseNumber) ?? null
}

export const getPurchasesBySupplier = async (
  proveedorId: string,
): Promise<PurchaseEntity[]> => {
  return purchaseStore.filter((purchase) => purchase.proveedorId === proveedorId)
}

export const createPurchase = async (
  input: PurchaseCreateInput,
): Promise<PurchaseEntity> => {
  const now = new Date().toISOString()
  const productsTotal = calculateProductsTotal(input.productos)
  const calculatedAmount = input.totalAmount ?? productsTotal - (input.discountTotal ?? 0) + (input.taxTotal ?? 0) + (input.extraCosts ?? 0)
  const purchase: PurchaseEntity = {
    id: generateId("compra"),
    purchaseNumber: generatePurchaseNumber(),
    proveedorId: input.proveedorId,
    fecha: input.fecha,
    userId: input.userId,
    productos: input.productos,
    totalUnitario: input.totalUnitario,
    totalAmount: calculatedAmount,
    currency: input.currency,
    exchangeRate: input.exchangeRate,
    discountTotal: input.discountTotal,
    taxTotal: input.taxTotal,
    extraCosts: input.extraCosts,
    status: input.status,
    observaciones: input.observaciones,
    attachments: input.attachments ?? [],
    auditoria: input.auditoria ?? [],
    createdAt: now,
    updatedAt: now,
  }

  purchaseStore.push(purchase)
  return purchase
}

export const updatePurchase = async (
  id: string,
  updates: PurchaseUpdateInput,
): Promise<PurchaseEntity | null> => {
  const purchase = await getPurchaseById(id)
  if (!purchase) return null
  const updated: PurchaseEntity = {
    ...purchase,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = purchaseStore.findIndex((item) => item.id === id)
  if (index >= 0) purchaseStore[index] = updated
  return updated
}

export const deletePurchase = async (id: string): Promise<boolean> => {
  const index = purchaseStore.findIndex((purchase) => purchase.id === id)
  if (index < 0) return false
  purchaseStore.splice(index, 1)
  return true
}

export const addPurchaseAttachment = async (
  id: string,
  attachment: PurchaseAttachmentCreateInput,
): Promise<PurchaseEntity | null> => {
  const purchase = await getPurchaseById(id)
  if (!purchase) return null
  const newAttachment = {
    ...attachment,
    id: generateId("adj"),
    uploadedAt: new Date().toISOString(),
  }
  purchase.attachments = [...purchase.attachments, newAttachment]
  purchase.updatedAt = new Date().toISOString()
  return purchase
}

export const addPurchaseAuditEntry = async (
  id: string,
  audit: PurchaseAuditEntry,
): Promise<PurchaseEntity | null> => {
  const purchase = await getPurchaseById(id)
  if (!purchase) return null
  purchase.auditoria = [...purchase.auditoria, audit]
  purchase.updatedAt = new Date().toISOString()
  return purchase
}

export const addSupplierAuditEntry = async (
  id: string,
  audit: SupplierAuditEntry,
): Promise<SupplierEntity | null> => {
  const supplier = await getSupplierById(id)
  if (!supplier) return null
  supplier.auditoria = [...supplier.auditoria, audit]
  supplier.updatedAt = new Date().toISOString()
  return supplier
}

export const dbPurchases = db
