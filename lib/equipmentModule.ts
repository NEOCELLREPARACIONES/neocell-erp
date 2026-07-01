import * as equipmentService from "@/services/equipmentService"
import * as equipmentValidator from "@/lib/validators/equipmentValidator"
import type {
  EquipmentEntity,
  EquipmentCreateInput,
  EquipmentUpdateInput,
  EquipmentStatus,
  PhysicalCondition,
  FunctionalCondition,
  EquipmentPhoto,
  EquipmentAccessory,
  EquipmentWarranty,
  EquipmentHistoryItem,
  EquipmentAuditEntry,
} from "@/types/equipmentModule"

export { equipmentService, equipmentValidator }
export type {
  EquipmentEntity,
  EquipmentCreateInput,
  EquipmentUpdateInput,
  EquipmentStatus,
  PhysicalCondition,
  FunctionalCondition,
  EquipmentPhoto,
  EquipmentAccessory,
  EquipmentWarranty,
  EquipmentHistoryItem,
  EquipmentAuditEntry,
}
