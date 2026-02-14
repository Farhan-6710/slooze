import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const products = await this.prisma.product.findMany();

    const totalProducts = products.length;

    const categories = [...new Set(products.map((p) => p.category))];
    const totalCategories = categories.length;

    const lowStockCount = products.filter(
      (p) => p.quantity > 0 && p.quantity <= 10,
    ).length;

    const outOfStockCount = products.filter((p) => p.quantity === 0).length;

    const totalInventoryValue = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );

    const categoryMap = new Map<string, number>();
    for (const product of products) {
      const current = categoryMap.get(product.category) || 0;
      categoryMap.set(product.category, current + 1);
    }
    const categoryDistribution = Array.from(categoryMap.entries()).map(
      ([category, count]) => ({ category, count }),
    );

    return {
      totalProducts,
      totalCategories,
      lowStockCount,
      outOfStockCount,
      totalInventoryValue: Math.round(totalInventoryValue * 100) / 100,
      categoryDistribution,
    };
  }
}
