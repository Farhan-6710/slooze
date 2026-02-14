import { ObjectType, Field, ID, registerEnumType } from "@nestjs/graphql";

export enum Role {
  MANAGER = "MANAGER",
  STORE_KEEPER = "STORE_KEEPER",
}

registerEnumType(Role, { name: "Role" });

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field(() => Role)
  role: Role;

  @Field()
  createdAt: Date;
}

@ObjectType()
export class AuthPayload {
  @Field()
  token: string;

  @Field(() => User)
  user: User;
}
