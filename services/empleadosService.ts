import { db } from "./db"
import type {
  EmployeeActionRecordCreateInput,
  EmployeeActionRecord,
  EmployeeAuditEntry,
  EmployeeCreateInput,
  EmployeeEntity,
  EmployeePerformanceMetrics,
  EmployeeUpdateInput,
} from "@/types/empleadosModule"

const employeeStore: EmployeeEntity[] = []

function generateId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`
}

const calculatePerformance = (employee: EmployeeEntity): EmployeePerformanceMetrics => {
  const totalRepairs = employee.reparacionesIds.length
  const totalSales = employee.ventasIds.length
  const totalActions = employee.actionRecords.length
  return {
    totalRepairs,
    totalSales,
    totalAuthorizedDiscounts: employee.authorizedDiscountIds.length,
    productivityScore: totalActions > 0 ? Math.round((totalRepairs + totalSales) / totalActions * 100) / 100 : 0,
    lastReviewDate: new Date().toISOString(),
  }
}

export const getAllEmployees = async (): Promise<EmployeeEntity[]> => {
  return employeeStore
}

export const getEmployeeById = async (
  id: string,
): Promise<EmployeeEntity | null> => {
  return employeeStore.find((employee) => employee.id === id) ?? null
}

export const getEmployeeByCode = async (
  codigoInterno: string,
): Promise<EmployeeEntity | null> => {
  return employeeStore.find((employee) => employee.codigoInterno === codigoInterno) ?? null
}

export const createEmployee = async (
  input: EmployeeCreateInput,
): Promise<EmployeeEntity> => {
  const now = new Date().toISOString()
  const employee: EmployeeEntity = {
    id: generateId("emp"),
    codigoInterno: input.codigoInterno,
    nombre: input.nombre,
    apellido: input.apellido,
    dni: input.dni,
    fechaNacimiento: input.fechaNacimiento,
    telefono: input.telefono,
    whatsapp: input.whatsapp,
    email: input.email,
    direccion: input.direccion,
    fechaIngreso: input.fechaIngreso,
    cargo: input.cargo,
    role: input.role,
    estado: input.estado,
    sucursal: input.sucursal,
    horariosTrabajo: input.horariosTrabajo ?? [],
    comisionVentas: input.comisionVentas,
    comisionReparaciones: input.comisionReparaciones,
    salario: input.salario,
    observaciones: input.observaciones,
    fotografiaUrl: input.fotografiaUrl,
    firmaDigitalUrl: input.firmaDigitalUrl,
    reparacionesIds: input.reparacionesIds ?? [],
    ventasIds: input.ventasIds ?? [],
    cajaSessionIds: input.cajaSessionIds ?? [],
    stockChangeIds: input.stockChangeIds ?? [],
    priceChangeIds: input.priceChangeIds ?? [],
    authorizedDiscountIds: input.authorizedDiscountIds ?? [],
    actionRecords: input.actionRecords ?? [],
    performanceMetrics: input.performanceMetrics ?? { totalRepairs: 0, totalSales: 0, totalAuthorizedDiscounts: 0, productivityScore: 0 },
    auditoria: input.auditoria ?? [],
    createdAt: now,
    updatedAt: now,
  }

  employee.performanceMetrics = calculatePerformance(employee)
  employeeStore.push(employee)
  return employee
}

export const updateEmployee = async (
  id: string,
  updates: EmployeeUpdateInput,
): Promise<EmployeeEntity | null> => {
  const employee = await getEmployeeById(id)
  if (!employee) return null
  const updated: EmployeeEntity = {
    ...employee,
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  updated.performanceMetrics = calculatePerformance(updated)
  const index = employeeStore.findIndex((item) => item.id === id)
  if (index >= 0) employeeStore[index] = updated
  return updated
}

export const deleteEmployee = async (id: string): Promise<boolean> => {
  const index = employeeStore.findIndex((employee) => employee.id === id)
  if (index < 0) return false
  employeeStore.splice(index, 1)
  return true
}

export const addEmployeeActionRecord = async (
  id: string,
  input: EmployeeActionRecordCreateInput,
): Promise<EmployeeEntity | null> => {
  const employee = await getEmployeeById(id)
  if (!employee) return null
  const now = new Date().toISOString()
  const action: EmployeeActionRecord = {
    id: generateId("act"),
    type: input.type,
    relatedId: input.relatedId,
    description: input.description,
    fecha: input.fecha,
    userId: input.userId,
  }
  employee.actionRecords = [...employee.actionRecords, action]
  employee.updatedAt = now
  employee.performanceMetrics = calculatePerformance(employee)
  return employee
}

export const addEmployeeAuditEntry = async (
  id: string,
  audit: EmployeeAuditEntry,
): Promise<EmployeeEntity | null> => {
  const employee = await getEmployeeById(id)
  if (!employee) return null
  employee.auditoria = [...employee.auditoria, audit]
  employee.updatedAt = new Date().toISOString()
  return employee
}

export const dbEmployees = db
