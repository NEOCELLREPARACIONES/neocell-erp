import * as repairService from "@/services/repairService"
import * as repairValidator from "@/lib/validators/repairValidator"
import type {
  RepairOrderEntity,
  RepairCreateInput,
  RepairUpdateInput,
  RepairStatus,
  RepairPriority,
  RepairProcedure,
  RepairProcedureItem,
  RepairPartUsage,
  RepairPhoto,
  RepairVideo,
  RepairAttachment,
  RepairSignature,
  RepairHistoryItem,
  RepairAuditEntry,
  WhatsAppMessage,
  RepairCatalogItem,
} from "@/types/repairModule"

export { repairService, repairValidator }
export type {
  RepairOrderEntity,
  RepairCreateInput,
  RepairUpdateInput,
  RepairStatus,
  RepairPriority,
  RepairProcedure,
  RepairProcedureItem,
  RepairPartUsage,
  RepairPhoto,
  RepairVideo,
  RepairAttachment,
  RepairSignature,
  RepairHistoryItem,
  RepairAuditEntry,
  WhatsAppMessage,
  RepairCatalogItem,
}
