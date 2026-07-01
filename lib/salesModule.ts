import * as salesService from "@/services/salesService"
import * as salesValidator from "@/lib/validators/salesValidator"
import type {
  SaleOrderEntity,
  SaleCreateInput,
  SaleUpdateInput,
  SaleStatus,
  PaymentMethod,
  PaymentState,
  SaleProductItem,
  SalePaymentHistoryItem,
  SaleAuditEntry,
} from "@/types/salesModule"

export { salesService, salesValidator }
export type {
  SaleOrderEntity,
  SaleCreateInput,
  SaleUpdateInput,
  SaleStatus,
  PaymentMethod,
  PaymentState,
  SaleProductItem,
  SalePaymentHistoryItem,
  SaleAuditEntry,
}
