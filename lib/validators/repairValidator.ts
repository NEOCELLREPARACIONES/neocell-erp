import type {
  RepairCreateInput,
  RepairUpdateInput,
  RepairPartUsage,
  RepairPhoto,
  RepairVideo,
  RepairAttachment,
  RepairSignature,
  RepairProcedureItem,
  RepairHistoryItem,
  RepairAuditEntry,
} from "@/types/repairModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const dateValid = (value?: string) => value ? !Number.isNaN(Date.parse(value)) : true
const numericPositive = (value?: number) => value === undefined || value >= 0

const validatePartUsage = (item: RepairPartUsage): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(item.productoId)) {
    errors.push("El repuesto debe referenciar un producto.")
  }
  if (!numericPositive(item.cantidad)) {
    errors.push("La cantidad del repuesto debe ser mayor o igual a 0.")
  }
  return { valid: errors.length === 0, errors }
}

const validateMedia = (media: RepairPhoto | RepairVideo | RepairAttachment): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(media.url)) {
    errors.push("La URL es obligatoria para los archivos multimedia.")
  }
  return { valid: errors.length === 0, errors }
}

const validateSignature = (signature: RepairSignature): ValidationResult => {
  const errors: string[] = []
  if (!dateValid(signature.signedAt)) {
    errors.push("La fecha de firma es inválida.")
  }
  if (!nonEmpty(signature.signerId)) {
    errors.push("El firmante es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateRepairCreateInput = (
  input: RepairCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.clienteId)) {
    errors.push("El cliente asociado es obligatorio.")
  }
  if (!nonEmpty(input.equipoId)) {
    errors.push("El equipo asociado es obligatorio.")
  }
  if (!nonEmpty(input.status)) {
    errors.push("El estado de la reparación es obligatorio.")
  }
  if (!nonEmpty(input.priority)) {
    errors.push("La prioridad de la reparación es obligatoria.")
  }
  if (!dateValid(input.fechaIngreso)) {
    errors.push("La fecha de ingreso no es válida.")
  }
  if (!dateValid(input.fechaPrometidaRetiro)) {
    errors.push("La fecha prometida de retiro no es válida.")
  }
  if (!dateValid(input.fechaEstimadaEntrega)) {
    errors.push("La fecha estimada de entrega no es válida.")
  }
  if (!dateValid(input.fechaRealEntrega)) {
    errors.push("La fecha real de entrega no es válida.")
  }
  if (input.repuestos) {
    input.repuestos.forEach((item) => {
      const result = validatePartUsage(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.fotos) {
    input.fotos.forEach((photo) => {
      const result = validateMedia(photo)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.videos) {
    input.videos.forEach((video) => {
      const result = validateMedia(video)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.attachments) {
    input.attachments.forEach((attachment) => {
      const result = validateMedia(attachment)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.firmaCliente) {
    const result = validateSignature(input.firmaCliente)
    if (!result.valid) errors.push(...result.errors)
  }
  if (input.firmaTecnico) {
    const result = validateSignature(input.firmaTecnico)
    if (!result.valid) errors.push(...result.errors)
  }
  if (input.procedimientos) {
    input.procedimientos.forEach((procedure) => {
      if (!nonEmpty(procedure.procedure)) {
        errors.push("El procedimiento debe estar definido.")
      }
    })
  }
  if (input.historial) {
    input.historial.forEach((history) => {
      const result = validateHistory(history)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.auditoria) {
    input.auditoria.forEach((audit) => {
      const result = validateAudit(audit)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  return { valid: errors.length === 0, errors }
}

const validateHistory = (history: RepairHistoryItem): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(history.fecha)) {
    errors.push("La fecha del historial es obligatoria.")
  }
  if (!nonEmpty(history.evento)) {
    errors.push("El evento del historial es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}

const validateAudit = (audit: RepairAuditEntry): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(audit.action)) {
    errors.push("La acción de auditoría es obligatoria.")
  }
  if (!nonEmpty(audit.entity)) {
    errors.push("La entidad auditada es obligatoria.")
  }
  if (!nonEmpty(audit.entityId)) {
    errors.push("El id de entidad auditada es obligatorio.")
  }
  if (!nonEmpty(audit.userId)) {
    errors.push("El usuario de auditoría es obligatorio.")
  }
  if (!dateValid(audit.timestamp)) {
    errors.push("La fecha de auditoría no es válida.")
  }
  return { valid: errors.length === 0, errors }
}

export const validateRepairUpdateInput = (
  input: RepairUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.fechaIngreso && !dateValid(input.fechaIngreso)) {
    errors.push("La fecha de ingreso no es válida.")
  }
  if (input.fechaPrometidaRetiro && !dateValid(input.fechaPrometidaRetiro)) {
    errors.push("La fecha prometida de retiro no es válida.")
  }
  if (input.fechaEstimadaEntrega && !dateValid(input.fechaEstimadaEntrega)) {
    errors.push("La fecha estimada de entrega no es válida.")
  }
  if (input.fechaRealEntrega && !dateValid(input.fechaRealEntrega)) {
    errors.push("La fecha real de entrega no es válida.")
  }
  if (input.repuestos) {
    input.repuestos.forEach((item) => {
      const result = validatePartUsage(item)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.fotos) {
    input.fotos.forEach((photo) => {
      const result = validateMedia(photo)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.videos) {
    input.videos.forEach((video) => {
      const result = validateMedia(video)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.attachments) {
    input.attachments.forEach((attachment) => {
      const result = validateMedia(attachment)
      if (!result.valid) errors.push(...result.errors)
    })
  }
  if (input.firmaCliente) {
    const result = validateSignature(input.firmaCliente)
    if (!result.valid) errors.push(...result.errors)
  }
  if (input.firmaTecnico) {
    const result = validateSignature(input.firmaTecnico)
    if (!result.valid) errors.push(...result.errors)
  }
  return { valid: errors.length === 0, errors }
}
