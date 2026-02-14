"use client";

import { useDashboard } from "@/hooks/useDashboard";
import { useProducts } from "@/hooks/useProducts";
import RoleGuard from "@/components/layout/RoleGuard";
import StatCard from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Package,
  Layers,
  AlertTriangle,
  XCircle,
  DollarSign,
  BarChart3,
} from "lucide-react";
import { STATUS_LABELS, STATUS_COLORS } from "@/constants/roles";
import { cn } from "@/lib/utils";
import { Role } from "@/types";

function DashboardContent() {
  const { stats, loading: statsLoading } = useDashboard();
  const { products, loading: productsLoading } = useProducts();

  if (statsLoading || productsLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-lg" />
      </div>
    );
  }

  if (!stats) return null;

  const lowStockProducts = products.filter(
    (p) => (p.quantity > 0 && p.quantity <= 10) || p.quantity === 0,
  );

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
          description="All commodities in inventory"
        />
        <StatCard
          title="Categories"
          value={stats.totalCategories}
          icon={Layers}
          description="Product categories"
        />
        <StatCard
          title="Low Stock"
          value={stats.lowStockCount}
          icon={AlertTriangle}
          description="Items with quantity ≤ 10"
          className={
            stats.lowStockCount > 0
              ? "border-amber-300 dark:border-amber-700"
              : ""
          }
        />
        <StatCard
          title="Out of Stock"
          value={stats.outOfStockCount}
          icon={XCircle}
          description="Items with zero quantity"
          className={stats.outOfStockCount > 0 ? "border-destructive/50" : ""}
        />
        <StatCard
          title="Inventory Value"
          value={`$${stats.totalInventoryValue.toLocaleString()}`}
          icon={DollarSign}
          description="Total value of all stock"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Distribution */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <BarChart3 size={16} /> Category Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.categoryDistribution.map((cat) => {
              const percentage = Math.round(
                (cat.count / stats.totalProducts) * 100,
              );
              return (
                <div key={cat.category} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{cat.category}</span>
                    <span className="text-muted-foreground">
                      {cat.count} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-500" />
              Stock Alerts
              {lowStockProducts.length > 0 && (
                <Badge variant="secondary" className="ml-auto text-xs">
                  {lowStockProducts.length} items
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">
                All products are well-stocked
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium text-sm">
                        {product.name}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {product.sku}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "text-sm font-medium",
                            product.quantity === 0
                              ? "text-destructive"
                              : "text-amber-600 dark:text-amber-400",
                          )}
                        >
                          {product.quantity}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-[10px]",
                            STATUS_COLORS[product.status],
                          )}
                        >
                          {STATUS_LABELS[product.status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <RoleGuard allowedRoles={[Role.MANAGER]}>
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of your commodities inventory
          </p>
        </div>
        <DashboardContent />
      </div>
    </RoleGuard>
  );
}
