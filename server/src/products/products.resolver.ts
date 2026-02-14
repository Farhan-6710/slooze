import { Resolver, Query, Mutation, Args, ID } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./models/product.model";
import { CreateProductInput, UpdateProductInput } from "./dto/product.input";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private productsService: ProductsService) {}

  @Query(() => [Product])
  @UseGuards(GqlAuthGuard)
  async products(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  @Query(() => Product)
  @UseGuards(GqlAuthGuard)
  async product(@Args("id", { type: () => ID }) id: string): Promise<Product> {
    return this.productsService.findOne(id);
  }

  @Mutation(() => Product)
  @UseGuards(GqlAuthGuard)
  async createProduct(
    @Args("input") input: CreateProductInput,
  ): Promise<Product> {
    return this.productsService.create(input);
  }

  @Mutation(() => Product)
  @UseGuards(GqlAuthGuard)
  async updateProduct(
    @Args("id", { type: () => ID }) id: string,
    @Args("input") input: UpdateProductInput,
  ): Promise<Product> {
    return this.productsService.update(id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteProduct(
    @Args("id", { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.productsService.delete(id);
  }
}
