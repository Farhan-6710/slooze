import { ObjectType, Field, Int, Float } from "@nestjs/graphql";

@ObjectType()
export class CategoryCount {
  @Field()
  category: string;

  @Field(() => Int)
  count: number;
}

@ObjectType()
export class DashboardStats {
  @Field(() => Int)
  totalProducts: number;

  @Field(() => Int)
  totalCategories: number;

  @Field(() => Int)
  lowStockCount: number;

  @Field(() => Int)
  outOfStockCount: number;

  @Field(() => Float)
  totalInventoryValue: number;

  @Field(() => [CategoryCount])
  categoryDistribution: CategoryCount[];
}
