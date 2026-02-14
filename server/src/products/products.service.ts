import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateProductInput, UpdateProductInput } from "./dto/product.input";
import { Product } from "./models/product.model";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Product[]> {
    const products = await this.prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return products as any as Product[];
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException("Product not found");
    return product as any as Product;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const existing = await this.prisma.product.findUnique({
      where: { sku: input.sku },
    });
    if (existing) throw new ConflictException("SKU already exists");

    const product = await this.prisma.product.create({ data: input });
    return product as any as Product;
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    await this.findOne(id);

    if (input.sku) {
      const existing = await this.prisma.product.findFirst({
        where: { sku: input.sku, NOT: { id } },
      });
      if (existing) throw new ConflictException("SKU already in use");
    }

    const data: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input)) {
      if (value !== undefined) data[key] = value;
    }

    const product = await this.prisma.product.update({ where: { id }, data });
    return product as any as Product;
  }

  async delete(id: string) {
    await this.findOne(id);
    await this.prisma.product.delete({ where: { id } });
    return true;
  }
}
