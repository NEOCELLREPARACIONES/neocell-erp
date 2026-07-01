import { db } from "./db"
import {
  ClientCreateInput,
  ClientEntity,
  ClientStatus,
  ClientUpdateInput,
} from "@/types/clientModule"

// Placeholder para futuras integraciones de base de datos.
// Actualmente actúa sobre datos en memoria para preparar la arquitectura.
const clientStore: ClientEntity[] = []

function generateId() {
  return `cli_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

export const getAllClients = async (): Promise<ClientEntity[]> => {
  return clientStore
}

export const getClientById = async (id: string): Promise<ClientEntity | null> => {
  return clientStore.find((client) => client.id === id) ?? null
}

export const createClient = async (input: ClientCreateInput): Promise<ClientEntity> => {
  const now = new Date().toISOString()
  const emailId = `email_${Date.now()}`
  const phoneId = `phone_${Date.now()}`
  const client: ClientEntity = {
    id: generateId(),
    name: input.name,
    company: input.company,
    status: input.status,
    primaryEmail: input.primaryEmail,
    primaryPhone: input.primaryPhone,
    whatsapp: input.whatsapp,
    phones: input.phones ?? [
      {
        id: phoneId,
        number: input.primaryPhone,
        type: "principal",
        isWhatsapp: Boolean(input.whatsapp),
      },
    ],
    emails: input.emails ?? [
      {
        id: emailId,
        email: input.primaryEmail,
        type: "principal",
      },
    ],
    address: input.address,
    notes: input.notes,
    equipos: input.equipos ?? [],
    historialReparaciones: input.historialReparaciones ?? [],
    historialCompras: input.historialCompras ?? [],
    garantias: input.garantias ?? [],
    attachments: input.attachments ?? [],
    labels: input.labels ?? [],
    audit: input.audit ?? [],
    createdAt: now,
    updatedAt: now,
  }
  clientStore.push(client)
  return client
}

export const updateClient = async (
  id: string,
  updates: ClientUpdateInput,
): Promise<ClientEntity | null> => {
  const client = await getClientById(id)
  if (!client) return null
  const updated: ClientEntity = {
    ...client,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = clientStore.findIndex((item) => item.id === id)
  if (index >= 0) {
    clientStore[index] = updated
  }
  return updated
}

export const deleteClient = async (id: string): Promise<boolean> => {
  const index = clientStore.findIndex((client) => client.id === id)
  if (index < 0) return false
  clientStore.splice(index, 1)
  return true
}

export const searchClients = async (query: string): Promise<ClientEntity[]> => {
  const normalized = query.trim().toLowerCase()
  return clientStore.filter((client) =>
    [
      client.name,
      client.company,
      client.primaryEmail,
      client.primaryPhone,
      client.whatsapp ?? "",
      client.address?.city ?? "",
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(normalized)),
  )
}

export const attachFileToClient = async (
  clientId: string,
  attachment: ClientEntity["attachments"][number],
): Promise<ClientEntity | null> => {
  const client = await getClientById(clientId)
  if (!client) return null
  client.attachments = [...(client.attachments ?? []), attachment]
  client.updatedAt = new Date().toISOString()
  return client
}

export const getClientStatuses = (): ClientStatus[] => {
  return ["Activo", "Inactivo", "Prospecto"]
}

export const dbClient = db // export placeholder para future DB usage
