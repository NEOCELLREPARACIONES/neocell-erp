import * as inventoryService from "@/services/inventoryService"
import * as inventoryValidator from "@/lib/validators/inventoryValidator"
import type {
  InventoryProduct,
  InventoryProductCreateInput,
  InventoryProductUpdateInput,
  InventoryBulkPriceUpdate,
  InventoryCsvRecord,
  ProductMovement,
  InventoryAuditEntry,
  ProductLocation,
  SupplierReference,
  ProductCategory,
} from "@/types/inventoryModule"

export { inventoryService, inventoryValidator }
export type {
  InventoryProduct,
  InventoryProductCreateInput,
  InventoryProductUpdateInput,
  InventoryBulkPriceUpdate,
  InventoryCsvRecord,
  ProductMovement,
  InventoryAuditEntry,
  ProductLocation,
  SupplierReference,
  ProductCategory,
}
