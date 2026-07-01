import { db } from "./db"
import type {
  RepairOrderEntity,
  RepairCreateInput,
  RepairUpdateInput,
  RepairHistoryItem,
  RepairPhoto,
  RepairVideo,
  RepairAttachment,
} from "@/types/repairModule"

const repairStore: RepairOrderEntity[] = []

function generateId() {
  return `rep_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const count = repairStore.filter((item) => item.orderNumber.startsWith(`NC-${year}-`)).length
  const next = count + 1
  return `NC-${year}-${String(next).padStart(6, "0")}`
}

export const getAllRepairOrders = async (): Promise<RepairOrderEntity[]> => {
  return repairStore
}

export const getRepairOrderById = async (id: string): Promise<RepairOrderEntity | null> => {
  return repairStore.find((repair) => repair.id === id) ?? null
}

export const getRepairOrderByNumber = async (
  orderNumber: string,
): Promise<RepairOrderEntity | null> => {
  return repairStore.find((repair) => repair.orderNumber === orderNumber) ?? null
}

export const createRepairOrder = async (
  input: RepairCreateInput,
): Promise<RepairOrderEntity> => {
  const now = new Date().toISOString()
  const repair: RepairOrderEntity = {
    id: generateId(),
    orderNumber: generateOrderNumber(),
    clienteId: input.clienteId,
    equipoId: input.equipoId,
    technicianId: input.technicianId,
    status: input.status,
    priority: input.priority,
    fechaIngreso: input.fechaIngreso,
    fechaPrometidaRetiro: input.fechaPrometidaRetiro,
    fechaEstimadaEntrega: input.fechaEstimadaEntrega,
    fechaRealEntrega: input.fechaRealEntrega,
    diagnostico: input.diagnostico,
    presupuesto: input.presupuesto,
    manoObra: input.manoObra,
    repuestos: input.repuestos ?? [],
    tiempoEstimadoHoras: input.tiempoEstimadoHoras,
    tiempoRealHoras: input.tiempoRealHoras,
    garantiaId: input.garantiaId,
    garantiaDescripcion: input.garantiaDescripcion,
    fotos: input.fotos ?? [],
    videos: input.videos ?? [],
    attachments: input.attachments ?? [],
    firmaCliente: input.firmaCliente,
    firmaTecnico: input.firmaTecnico,
    historial: input.historial ?? [],
    auditoria: input.auditoria ?? [],
    procedimientos: input.procedimientos ?? [],
    whatsappMessages: input.whatsappMessages ?? [],
    inventoryReservationId: input.inventoryReservationId,
    cajaEntryId: input.cajaEntryId,
    ventaId: input.ventaId,
    aiRecommendations: input.aiRecommendations ?? [],
    createdAt: now,
    updatedAt: now,
  }
  repairStore.push(repair)
  return repair
}

export const updateRepairOrder = async (
  id: string,
  updates: RepairUpdateInput,
): Promise<RepairOrderEntity | null> => {
  const repair = await getRepairOrderById(id)
  if (!repair) return null
  const updated: RepairOrderEntity = {
    ...repair,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = repairStore.findIndex((item) => item.id === id)
  if (index >= 0) {
    repairStore[index] = updated
  }
  return updated
}

export const deleteRepairOrder = async (id: string): Promise<boolean> => {
  const index = repairStore.findIndex((repair) => repair.id === id)
  if (index < 0) return false
  repairStore.splice(index, 1)
  return true
}

export const addRepairHistoryEntry = async (
  id: string,
  history: RepairHistoryItem,
): Promise<RepairOrderEntity | null> => {
  const repair = await getRepairOrderById(id)
  if (!repair) return null
  repair.historial = [...repair.historial, history]
  repair.updatedAt = new Date().toISOString()
  return repair
}

export const attachPhotoToRepair = async (
  id: string,
  photo: RepairPhoto,
): Promise<RepairOrderEntity | null> => {
  const repair = await getRepairOrderById(id)
  if (!repair) return null
  repair.fotos = [...repair.fotos, photo]
  repair.updatedAt = new Date().toISOString()
  return repair
}

export const attachVideoToRepair = async (
  id: string,
  video: RepairVideo,
): Promise<RepairOrderEntity | null> => {
  const repair = await getRepairOrderById(id)
  if (!repair) return null
  repair.videos = [...repair.videos, video]
  repair.updatedAt = new Date().toISOString()
  return repair
}

export const addRepairAttachment = async (
  id: string,
  attachment: RepairAttachment,
): Promise<RepairOrderEntity | null> => {
  const repair = await getRepairOrderById(id)
  if (!repair) return null
  repair.attachments = [...repair.attachments, attachment]
  repair.updatedAt = new Date().toISOString()
  return repair
}

export const dbRepair = db
