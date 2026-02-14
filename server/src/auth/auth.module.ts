import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { AuthResolver } from "./auth.resolver";

@Module({
  imports: [
    JwtModule.register({
      secret:
        process.env.JWT_SECRET || "slooze-secret-key-change-in-production",
      signOptions: { expiresIn: "7d" },
    }),
  ],
  providers: [AuthService, AuthResolver],
  exports: [JwtModule],
})
export class AuthModule {}
