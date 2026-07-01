import { db } from "./db"
import type {
  CashLoanCreateInput,
  CashLoanEntity,
  CashLoanReturnInput,
  CashLoanStatus,
  CashLoanUpdateInput,
  CashMovementCreateInput,
  CashMovementEntity,
  CashMovementUpdateInput,
  CashRegisterCloseInput,
  CashRegisterSessionEntity,
  CashRegisterOpenInput,
  CashRegisterSchedule,
  CashRegisterSummary,
} from "@/types/cajaModule"

const cashRegisterStore: CashRegisterSessionEntity[] = []
const cashMovementStore: CashMovementEntity[] = []
const cashLoanStore: CashLoanEntity[] = []

function generateId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

const defaultSchedule: CashRegisterSchedule = [
  { label: "Lunes a Viernes Mañana", start: "08:30", end: "12:30" },
  { label: "Lunes a Viernes Tarde", start: "16:30", end: "20:30" },
  { label: "Sábado Mañana", start: "08:30", end: "12:30" },
  { label: "Sábado Tarde", start: "17:00", end: "20:30" },
]

export const openCashRegister = async (
  input: CashRegisterOpenInput,
): Promise<CashRegisterSessionEntity> => {
  const now = new Date().toISOString()
  const session: CashRegisterSessionEntity = {
    id: generateId("caja"),
    registerName: input.registerName,
    status: "Abierta",
    openedAt: input.fecha,
    closedAt: undefined,
    aperturaAutomatica: input.aperturaAutomatica ?? true,
    initialBalance: input.initialBalance,
    currentBalance: input.initialBalance,
    finalBalance: undefined,
    arqueoBalance: undefined,
    observaciones: input.observaciones,
    userId: input.userId,
    movements: [],
    schedule: input.schedule ?? defaultSchedule,
    auditoria: [],
    createdAt: now,
    updatedAt: now,
  }

  cashRegisterStore.push(session)
  return session
}

export const getOpenCashRegister = async (): Promise<CashRegisterSessionEntity | null> => {
  return cashRegisterStore.find((session) => session.status === "Abierta") ?? null
}

export const getCashRegisterById = async (
  id: string,
): Promise<CashRegisterSessionEntity | null> => {
  return cashRegisterStore.find((session) => session.id === id) ?? null
}

export const closeCashRegister = async (
  id: string,
  input: CashRegisterCloseInput,
): Promise<CashRegisterSessionEntity | null> => {
  const session = await getCashRegisterById(id)
  if (!session) return null
  if (session.status !== "Abierta") return session
  const updated: CashRegisterSessionEntity = {
    ...session,
    status: "Cerrada",
    closedAt: input.closedAt ?? new Date().toISOString(),
    finalBalance: input.finalBalance,
    currentBalance: input.finalBalance,
    observaciones: input.observaciones ?? session.observaciones,
    updatedAt: new Date().toISOString(),
  }
  const index = cashRegisterStore.findIndex((item) => item.id === id)
  cashRegisterStore[index] = updated
  return updated
}

export const performArqueo = async (
  id: string,
  arqueoBalance: number,
  notas?: string,
): Promise<CashRegisterSessionEntity | null> => {
  const session = await getCashRegisterById(id)
  if (!session) return null
  session.arqueoBalance = arqueoBalance
  session.observaciones = notas ?? session.observaciones
  session.updatedAt = new Date().toISOString()
  return session
}

export const addCashMovement = async (
  input: CashMovementCreateInput,
): Promise<CashMovementEntity | null> => {
  const session = await getCashRegisterById(input.sessionId)
  if (!session) return null
  const now = new Date().toISOString()
  const movement: CashMovementEntity = {
    id: generateId("mov"),
    sessionId: input.sessionId,
    type: input.type,
    amount: input.amount,
    paymentMethod: input.paymentMethod,
    fecha: input.fecha,
    referencia: input.referencia,
    categoria: input.categoria,
    observaciones: input.observaciones,
    userId: input.userId,
    relatedVentaId: input.relatedVentaId,
    relatedCompraId: input.relatedCompraId,
    relatedDevolucionId: input.relatedDevolucionId,
    relatedAjusteId: input.relatedAjusteId,
    createdAt: now,
    updatedAt: now,
    auditoria: [],
  }

  cashMovementStore.push(movement)
  session.movements.push(movement)
  session.currentBalance += input.type === "Egreso" || input.type === "Compra" || input.type === "Gasto" || input.type === "Devolución" ? -input.amount : input.amount
  session.updatedAt = new Date().toISOString()
  return movement
}

export const updateCashMovement = async (
  id: string,
  updates: CashMovementUpdateInput,
): Promise<CashMovementEntity | null> => {
  const movement = cashMovementStore.find((item) => item.id === id)
  if (!movement) return null
  const updated: CashMovementEntity = {
    ...movement,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  const index = cashMovementStore.findIndex((item) => item.id === id)
  if (index >= 0) cashMovementStore[index] = updated
  const session = await getCashRegisterById(movement.sessionId)
  if (session) {
    const sessionIndex = session.movements.findIndex((item) => item.id === id)
    if (sessionIndex >= 0) session.movements[sessionIndex] = updated
    session.updatedAt = new Date().toISOString()
  }
  return updated
}

export const getMovementsBySession = async (
  sessionId: string,
): Promise<CashMovementEntity[]> => {
  return cashMovementStore.filter((movement) => movement.sessionId === sessionId)
}

export const getCashRegisterSummary = async (
  sessionId: string,
): Promise<CashRegisterSummary | null> => {
  const session = await getCashRegisterById(sessionId)
  if (!session) return null
  const totalIngresos = session.movements
    .filter((movement) => movement.type === "Ingreso" || movement.type === "Venta")
    .reduce((sum, movement) => sum + movement.amount, 0)
  const totalEgresos = session.movements
    .filter((movement) => movement.type === "Egreso" || movement.type === "Compra" || movement.type === "Gasto" || movement.type === "Devolución")
    .reduce((sum, movement) => sum + movement.amount, 0)
  return {
    session,
    totalIngresos,
    totalEgresos,
    balanceNeto: totalIngresos - totalEgresos,
    movimientoCount: session.movements.length,
  }
}

export const createCashLoan = async (
  input: CashLoanCreateInput,
): Promise<CashLoanEntity> => {
  const now = new Date().toISOString()
  const loan: CashLoanEntity = {
    id: generateId("loan"),
    borrower: input.borrower,
    amount: input.amount,
    moneda: input.moneda,
    fechaPrestamo: input.fechaPrestamo,
    fechaDevolucion: input.fechaDevolucion,
    status: input.status,
    observaciones: input.observaciones,
    userId: input.userId,
    relatedMovementId: input.relatedMovementId,
    createdAt: now,
    updatedAt: now,
  }

  cashLoanStore.push(loan)
  return loan
}

export const getCashLoanById = async (
  id: string,
): Promise<CashLoanEntity | null> => {
  return cashLoanStore.find((loan) => loan.id === id) ?? null
}

export const updateCashLoan = async (
  id: string,
  updates: CashLoanUpdateInput,
): Promise<CashLoanEntity | null> => {
  const loan = await getCashLoanById(id)
  if (!loan) return null
  const updated: CashLoanEntity = {
    ...loan,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  if (updates.fechaDevolucion && updated.status !== "Cancelado") {
    updated.status = "Cancelado"
  }
  const index = cashLoanStore.findIndex((item) => item.id === id)
  if (index >= 0) cashLoanStore[index] = updated
  return updated
}

export const returnCashLoan = async (
  id: string,
  input: CashLoanReturnInput,
): Promise<CashLoanEntity | null> => {
  const loan = await getCashLoanById(id)
  if (!loan) return null
  loan.fechaDevolucion = input.fechaDevolucion
  loan.observaciones = input.observaciones ?? loan.observaciones
  loan.status = "Cancelado"
  loan.updatedAt = new Date().toISOString()
  return loan
}

export const listOpenCashLoans = async (): Promise<CashLoanEntity[]> => {
  return cashLoanStore.filter((loan) => loan.status !== "Cancelado")
}

export const dbCaja = db
