"use client";

import { Package, AlertTriangle, XCircle, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STATUS_LABELS, STATUS_COLORS } from "@/constants/roles";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
}

const ProductCard = ({ product, onEdit, onDelete }: ProductCardProps) => {
  const isLowStock = product.quantity > 0 && product.quantity <= 10;
  const isOutOfStock = product.quantity === 0;

  return (
    <Card className="group transition-all hover:shadow-md h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
              <Package size={18} className="text-secondary-foreground" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold leading-tight">
                {product.name}
              </CardTitle>
              <p className="text-xs text-muted-foreground">{product.sku}</p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className={cn(
              "text-[10px] font-medium",
              STATUS_COLORS[product.status],
            )}
          >
            {STATUS_LABELS[product.status]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 h-full">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Category</p>
            <p className="font-medium">{product.category}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="font-medium">${product.price.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Quantity</p>
            <div className="flex items-center gap-1">
              <p
                className={cn(
                  "font-medium",
                  isOutOfStock && "text-destructive",
                  isLowStock && "text-amber-600 dark:text-amber-400",
                )}
              >
                {product.quantity}
              </p>
              {isLowStock && (
                <AlertTriangle size={12} className="text-amber-500" />
              )}
              {isOutOfStock && (
                <XCircle size={12} className="text-destructive" />
              )}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Value</p>
            <p className="font-medium">
              ${(product.price * product.quantity).toFixed(2)}
            </p>
          </div>
        </div>

        {product.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}

        {(onEdit || onDelete) && (
          <div className="flex gap-2 pt-2 mt-auto">
            {onEdit && (
              <Button
                onClick={() => onEdit(product)}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                <Pencil size={14} className="mr-1" />
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                onClick={() => onDelete(product)}
                variant="destructive"
                size="sm"
                className="flex-1"
              >
                <Trash2 size={14} className="mr-1" />
                Delete
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
