import { db } from "./db"
import type {
  InventoryProduct,
  InventoryProductCreateInput,
  InventoryProductUpdateInput,
  InventoryBulkPriceUpdate,
  InventoryCsvRecord,
  ProductMovement,
  InventoryAuditEntry,
} from "@/types/inventoryModule"

const inventoryStore: InventoryProduct[] = []

function generateId() {
  return `prd_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

export const getAllProducts = async (): Promise<InventoryProduct[]> => {
  return inventoryStore
}

export const getProductById = async (id: string): Promise<InventoryProduct | null> => {
  return inventoryStore.find((product) => product.id === id) ?? null
}

export const getProductByBarcode = async (barcode: string): Promise<InventoryProduct | null> => {
  return inventoryStore.find((product) => product.codigoBarras === barcode) ?? null
}

export const getProductByQr = async (qr: string): Promise<InventoryProduct | null> => {
  return inventoryStore.find((product) => product.codigoQR === qr) ?? null
}

export const getProductByInternalCode = async (
  codigoInterno: string,
): Promise<InventoryProduct | null> => {
  return inventoryStore.find((product) => product.codigoInterno === codigoInterno) ?? null
}

export const createProduct = async (
  input: InventoryProductCreateInput,
): Promise<InventoryProduct> => {
  const now = new Date().toISOString()
  const product: InventoryProduct = {
    id: generateId(),
    codigoInterno: input.codigoInterno,
    codigoBarras: input.codigoBarras,
    codigoQR: input.codigoQR,
    nombre: input.nombre,
    descripcion: input.descripcion,
    descripcionIA: input.descripcionIA,
    categoriaId: input.categoriaId,
    subcategoriaId: input.subcategoriaId,
    marca: input.marca,
    modeloCompatible: input.modeloCompatible,
    proveedorPrincipalId: input.proveedorPrincipalId,
    proveedoresAlternativos: input.proveedoresAlternativos ?? [],
    precioCosto: input.precioCosto,
    precioUSD: input.precioUSD,
    cotizacionUSD: input.cotizacionUSD,
    precioEfectivo: input.precioEfectivo,
    precioTransferencia: input.precioTransferencia,
    precioDebito: input.precioDebito,
    precioCredito: input.precioCredito,
    precioFasCred: input.precioFasCred,
    precioCripto: input.precioCripto,
    gananciaAutomatica: input.gananciaAutomatica,
    margenGanancia: input.margenGanancia,
    stockActual: input.stockActual ?? 0,
    stockMinimo: input.stockMinimo,
    stockReservado: input.stockReservado ?? 0,
    ubicacion: input.ubicacion,
    estante: input.estante,
    visibleWeb: input.visibleWeb ?? "No",
    estado: input.estado ?? "Activo",
    fechaIngreso: input.fechaIngreso,
    fechaActualizacion: input.fechaActualizacion ?? now,
    movimientos: input.movimientos ?? [],
    auditoria: input.auditoria ?? [],
    createdAt: now,
    updatedAt: now,
  }
  inventoryStore.push(product)
  return product
}

export const updateProduct = async (
  id: string,
  updates: InventoryProductUpdateInput,
): Promise<InventoryProduct | null> => {
  const product = await getProductById(id)
  if (!product) return null
  const updated: InventoryProduct = {
    ...product,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = inventoryStore.findIndex((item) => item.id === id)
  if (index >= 0) {
    inventoryStore[index] = updated
  }
  return updated
}

export const deleteProduct = async (id: string): Promise<boolean> => {
  const index = inventoryStore.findIndex((product) => product.id === id)
  if (index < 0) return false
  inventoryStore.splice(index, 1)
  return true
}

export const bulkUpdatePrices = async (
  updates: InventoryBulkPriceUpdate[],
): Promise<InventoryProduct[]> => {
  const updatedProducts: InventoryProduct[] = []
  for (const update of updates) {
    const product = await getProductById(update.id)
    if (!product) continue
    const updated: InventoryProduct = {
      ...product,
      ...update,
      updatedAt: new Date().toISOString(),
    }
    const index = inventoryStore.findIndex((item) => item.id === update.id)
    if (index >= 0) {
      inventoryStore[index] = updated
      updatedProducts.push(updated)
    }
  }
  return updatedProducts
}

export const addMovement = async (
  productId: string,
  movement: ProductMovement,
): Promise<InventoryProduct | null> => {
  const product = await getProductById(productId)
  if (!product) return null
  product.movimientos = [...product.movimientos, movement]
  product.updatedAt = new Date().toISOString()
  return product
}

export const addAuditEntry = async (
  productId: string,
  audit: InventoryAuditEntry,
): Promise<InventoryProduct | null> => {
  const product = await getProductById(productId)
  if (!product) return null
  product.auditoria = [...product.auditoria, audit]
  product.updatedAt = new Date().toISOString()
  return product
}

export const searchProducts = async (
  query: string,
): Promise<InventoryProduct[]> => {
  const normalized = query.trim().toLowerCase()
  return inventoryStore.filter((product) =>
    [
      product.nombre,
      product.codigoInterno,
      product.codigoBarras,
      product.codigoQR,
      product.descripcion,
    ]
      .filter((value): value is string => typeof value === "string" && value.length > 0)
      .some((value) => value.toLowerCase().includes(normalized)),
  )
}

export const importCsvRecords = async (
  records: InventoryCsvRecord[],
): Promise<InventoryProduct[]> => {
  const created: InventoryProduct[] = []
  for (const record of records) {
    const product = await createProduct({
      codigoInterno: record.codigoInterno,
      codigoBarras: record.codigoBarras,
      codigoQR: record.codigoQR,
      nombre: record.nombre,
      descripcion: record.descripcion,
      categoriaId: record.categoriaId,
      subcategoriaId: record.subcategoriaId,
      marca: record.marca,
      modeloCompatible: record.modeloCompatible,
      proveedorPrincipalId: record.proveedorPrincipalId,
      precioCosto: record.precioCosto ? Number(record.precioCosto) : undefined,
      precioUSD: record.precioUSD ? Number(record.precioUSD) : undefined,
      cotizacionUSD: record.cotizacionUSD ? Number(record.cotizacionUSD) : undefined,
      stockActual: record.stockActual ? Number(record.stockActual) : undefined,
      stockMinimo: record.stockMinimo ? Number(record.stockMinimo) : undefined,
      stockReservado: record.stockReservado ? Number(record.stockReservado) : undefined,
      visibleWeb: record.visibleWeb as "Si" | "No" | undefined,
      estado: record.estado as "Activo" | "Inactivo" | undefined,
      fechaIngreso: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString(),
    })
    created.push(product)
  }
  return created
}

export const dbInventory = db
