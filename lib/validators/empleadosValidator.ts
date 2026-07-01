import type {
  EmployeeActionRecordCreateInput,
  EmployeeCreateInput,
  EmployeeStatus,
  EmployeeUpdateInput,
} from "@/types/empleadosModule"

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const nonEmpty = (value?: string) => Boolean(value && value.trim().length > 0)
const validDate = (value?: string) => Boolean(value && !Number.isNaN(Date.parse(value)))
const positiveNumber = (value?: number) => value === undefined || value >= 0

export const validateEmployeeCreateInput = (
  input: EmployeeCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.codigoInterno)) {
    errors.push("El código interno es obligatorio.")
  }
  if (!nonEmpty(input.nombre)) {
    errors.push("El nombre es obligatorio.")
  }
  if (!nonEmpty(input.apellido)) {
    errors.push("El apellido es obligatorio.")
  }
  if (!nonEmpty(input.dni)) {
    errors.push("El DNI es obligatorio.")
  }
  if (!nonEmpty(input.fechaNacimiento) || !validDate(input.fechaNacimiento)) {
    errors.push("La fecha de nacimiento no es válida.")
  }
  if (!nonEmpty(input.fechaIngreso) || !validDate(input.fechaIngreso)) {
    errors.push("La fecha de ingreso no es válida.")
  }
  if (!nonEmpty(input.cargo)) {
    errors.push("El cargo es obligatorio.")
  }
  if (!nonEmpty(input.role)) {
    errors.push("El rol del sistema es obligatorio.")
  }
  if (!nonEmpty(input.estado)) {
    errors.push("El estado del empleado es obligatorio.")
  }
  if (!positiveNumber(input.salario)) {
    errors.push("El salario debe ser mayor o igual a cero.")
  }
  if (input.comisionVentas !== undefined && !positiveNumber(input.comisionVentas)) {
    errors.push("La comisión por ventas no puede ser negativa.")
  }
  if (input.comisionReparaciones !== undefined && !positiveNumber(input.comisionReparaciones)) {
    errors.push("La comisión por reparaciones no puede ser negativa.")
  }
  if (input.horariosTrabajo) {
    input.horariosTrabajo.forEach((segment, index) => {
      if (!nonEmpty(segment.dayOfWeek)) {
        errors.push(`El horario ${index + 1} debe incluir un día de la semana.`)
      }
      if (!nonEmpty(segment.start)) {
        errors.push(`El horario ${index + 1} debe incluir una hora de inicio.`)
      }
      if (!nonEmpty(segment.end)) {
        errors.push(`El horario ${index + 1} debe incluir una hora de fin.`)
      }
      if (!validDate(`1970-01-01T${segment.start}:00`) || !validDate(`1970-01-01T${segment.end}:00`)) {
        errors.push(`El horario ${index + 1} debe tener horas válidas.`)
      }
    })
  }
  return { valid: errors.length === 0, errors }
}

export const validateEmployeeUpdateInput = (
  input: EmployeeUpdateInput,
): ValidationResult => {
  const errors: string[] = []
  if (input.fechaNacimiento && !validDate(input.fechaNacimiento)) {
    errors.push("La fecha de nacimiento no es válida.")
  }
  if (input.fechaIngreso && !validDate(input.fechaIngreso)) {
    errors.push("La fecha de ingreso no es válida.")
  }
  if (input.salario !== undefined && input.salario < 0) {
    errors.push("El salario no puede ser negativo.")
  }
  if (input.comisionVentas !== undefined && input.comisionVentas < 0) {
    errors.push("La comisión por ventas no puede ser negativa.")
  }
  if (input.comisionReparaciones !== undefined && input.comisionReparaciones < 0) {
    errors.push("La comisión por reparaciones no puede ser negativa.")
  }
  if (input.horariosTrabajo) {
    input.horariosTrabajo.forEach((segment, index) => {
      if (!nonEmpty(segment.dayOfWeek)) {
        errors.push(`El horario ${index + 1} debe incluir un día de la semana.`)
      }
      if (!nonEmpty(segment.start)) {
        errors.push(`El horario ${index + 1} debe incluir una hora de inicio.`)
      }
      if (!nonEmpty(segment.end)) {
        errors.push(`El horario ${index + 1} debe incluir una hora de fin.`)
      }
    })
  }
  return { valid: errors.length === 0, errors }
}

export const validateActionRecordCreateInput = (
  input: EmployeeActionRecordCreateInput,
): ValidationResult => {
  const errors: string[] = []
  if (!nonEmpty(input.type)) {
    errors.push("El tipo de acción es obligatorio.")
  }
  if (!nonEmpty(input.description)) {
    errors.push("La descripción de la acción es obligatoria.")
  }
  if (!nonEmpty(input.fecha) || !validDate(input.fecha)) {
    errors.push("La fecha de la acción no es válida.")
  }
  if (!nonEmpty(input.userId)) {
    errors.push("El usuario responsable de la acción es obligatorio.")
  }
  return { valid: errors.length === 0, errors }
}
