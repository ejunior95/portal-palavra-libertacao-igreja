import { Module } from "@nestjs/common";
import { DeepSeekModule } from "./ai/deepseek.module.js";
import { HealthController } from "./health/health.controller.js";
import { InsightsModule } from "./insights/insights.module.js";

@Module({
  imports: [DeepSeekModule, InsightsModule],
  controllers: [HealthController],
})
export class AppModule {}
