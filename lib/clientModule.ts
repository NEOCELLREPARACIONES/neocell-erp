import * as clientService from "@/services/clientService"
import * as clientValidator from "@/lib/validators/clientValidator"
import type {
  ClientEntity,
  ClientCreateInput,
  ClientUpdateInput,
  ClientStatus,
  ClientPhone,
  ClientEmail,
  ClientAddress,
  ClientAttachment,
  ClientEquipment,
  RepairHistoryItem,
  PurchaseHistoryItem,
  WarrantyItem,
  AuditEntry,
} from "@/types/clientModule"

export { clientService, clientValidator }
export type {
  ClientEntity,
  ClientCreateInput,
  ClientUpdateInput,
  ClientStatus,
  ClientPhone,
  ClientEmail,
  ClientAddress,
  ClientAttachment,
  ClientEquipment,
  RepairHistoryItem,
  PurchaseHistoryItem,
  WarrantyItem,
  AuditEntry,
}
