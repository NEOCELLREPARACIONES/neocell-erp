import * as empleadosService from "@/services/empleadosService"
import * as empleadosValidator from "@/lib/validators/empleadosValidator"
import type {
  EmployeeActionRecordCreateInput,
  EmployeeCreateInput,
  EmployeeEntity,
  EmployeePerformanceMetrics,
  EmployeeStatus,
  EmployeeRole,
  EmployeeUpdateInput,
} from "@/types/empleadosModule"

export { empleadosService, empleadosValidator }
export type {
  EmployeeActionRecordCreateInput,
  EmployeeCreateInput,
  EmployeeEntity,
  EmployeePerformanceMetrics,
  EmployeeStatus,
  EmployeeRole,
  EmployeeUpdateInput,
}
