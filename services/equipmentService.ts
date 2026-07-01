import { db } from "./db"
import {
  EquipmentEntity,
  EquipmentCreateInput,
  EquipmentUpdateInput,
} from "@/types/equipmentModule"

const equipmentStore: EquipmentEntity[] = []

function generateId() {
  return `eq_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

export const getAllEquipment = async (): Promise<EquipmentEntity[]> => {
  return equipmentStore
}

export const getEquipmentById = async (id: string): Promise<EquipmentEntity | null> => {
  return equipmentStore.find((equipment) => equipment.id === id) ?? null
}

export const createEquipment = async (
  input: EquipmentCreateInput,
): Promise<EquipmentEntity> => {
  const now = new Date().toISOString()
  const equipment: EquipmentEntity = {
    id: generateId(),
    clienteId: input.clienteId,
    marca: input.marca,
    modelo: input.modelo,
    imei: input.imei,
    serialNumber: input.serialNumber,
    color: input.color,
    capacidad: input.capacidad,
    estadoFisico: input.estadoFisico,
    estadoFuncional: input.estadoFuncional,
    codigoInterno: input.codigoInterno,
    codigoQR: input.codigoQR,
    codigoBarras: input.codigoBarras,
    fechaIngreso: input.fechaIngreso,
    fechaEntrega: input.fechaEntrega,
    fotos: input.fotos ?? [],
    accesorios: input.accesorios ?? [],
    passwordProtected: input.passwordProtected,
    passwordHint: input.passwordHint,
    cuentaGoogle: input.cuentaGoogle,
    cuentaApple: input.cuentaApple,
    observaciones: input.observaciones,
    garantia: input.garantia,
    historial: input.historial ?? [],
    auditoria: input.auditoria ?? [],
    reparaciones: input.reparaciones ?? [],
    createdAt: now,
    updatedAt: now,
  }
  equipmentStore.push(equipment)
  return equipment
}

export const updateEquipment = async (
  id: string,
  updates: EquipmentUpdateInput,
): Promise<EquipmentEntity | null> => {
  const equipment = await getEquipmentById(id)
  if (!equipment) return null
  const updated: EquipmentEntity = {
    ...equipment,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = equipmentStore.findIndex((item) => item.id === id)
  if (index >= 0) {
    equipmentStore[index] = updated
  }
  return updated
}

export const deleteEquipment = async (id: string): Promise<boolean> => {
  const index = equipmentStore.findIndex((equipment) => equipment.id === id)
  if (index < 0) return false
  equipmentStore.splice(index, 1)
  return true
}

export const attachPhotoToEquipment = async (
  id: string,
  photo: EquipmentEntity["fotos"][number],
): Promise<EquipmentEntity | null> => {
  const equipment = await getEquipmentById(id)
  if (!equipment) return null
  equipment.fotos = [...equipment.fotos, photo]
  equipment.updatedAt = new Date().toISOString()
  return equipment
}

export const addHistoryEntry = async (
  id: string,
  history: EquipmentEntity["historial"][number],
): Promise<EquipmentEntity | null> => {
  const equipment = await getEquipmentById(id)
  if (!equipment) return null
  equipment.historial = [...equipment.historial, history]
  equipment.updatedAt = new Date().toISOString()
  return equipment
}

export const dbEquipment = db
