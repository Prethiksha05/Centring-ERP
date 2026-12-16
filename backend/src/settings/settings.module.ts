import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { SettingsController } from "./settings.controller.js"
import { SettingsService } from "./settings.service.js"
import { Setting } from "./entities/setting.entity.js"

@Module({
  imports: [TypeOrmModule.forFeature([Setting])],
  controllers: [SettingsController],
  providers: [SettingsService],
  exports: [SettingsService],
})
export class SettingsModule {}