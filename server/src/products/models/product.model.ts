import {
  ObjectType,
  Field,
  ID,
  Float,
  Int,
  registerEnumType,
} from "@nestjs/graphql";

export enum ProductStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  OUT_OF_STOCK = "OUT_OF_STOCK",
}

registerEnumType(ProductStatus, { name: "ProductStatus" });

@ObjectType()
export class Product {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  sku: string;

  @Field()
  category: string;

  @Field(() => Float)
  price: number;

  @Field(() => Int)
  quantity: number;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field(() => ProductStatus)
  status: ProductStatus;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
