import { Resolver, Query, Mutation, Args } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthPayload, User } from "./models/auth.model";
import { LoginInput, SignupInput } from "./dto/auth.input";
import { GqlAuthGuard } from "./guards/gql-auth.guard";
import { CurrentUser } from "./decorators/current-user.decorator";

@Resolver()
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation(() => AuthPayload)
  async login(@Args("input") input: LoginInput): Promise<AuthPayload> {
    return this.authService.login(input);
  }

  @Mutation(() => AuthPayload)
  async signup(@Args("input") input: SignupInput): Promise<AuthPayload> {
    return this.authService.signup(input);
  }

  @Query(() => User)
  @UseGuards(GqlAuthGuard)
  async me(@CurrentUser() user: any): Promise<User> {
    return this.authService.getMe(user.userId);
  }
}
