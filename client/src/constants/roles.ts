export { Role, ProductStatus } from "@/types";

export const ROLE_LABELS: Record<string, string> = {
  MANAGER: "Manager",
  STORE_KEEPER: "Store Keeper",
};

export const STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  OUT_OF_STOCK: "Out of Stock",
};

export const STATUS_COLORS: Record<string, string> = {
  ACTIVE:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  INACTIVE: "bg-gray-100 text-gray-800 dark:bg-gray-800/30 dark:text-gray-400",
  OUT_OF_STOCK: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export const LOW_STOCK_THRESHOLD = 10;
