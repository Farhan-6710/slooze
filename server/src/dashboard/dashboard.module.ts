import { Module } from "@nestjs/common";
import { DashboardService } from "./dashboard.service";
import { DashboardResolver } from "./dashboard.resolver";
import { AuthModule } from "../auth/auth.module";

@Module({
  imports: [AuthModule],
  providers: [DashboardService, DashboardResolver],
})
export class DashboardModule {}
