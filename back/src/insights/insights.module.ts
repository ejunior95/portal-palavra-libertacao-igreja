import { Module } from "@nestjs/common";
import { InsightsController } from "./insights.controller.js";
import { InsightsService } from "./insights.service.js";
import { SongsService } from "./songs.service.js";

@Module({
  controllers: [InsightsController],
  providers: [InsightsService, SongsService],
})
export class InsightsModule {}
