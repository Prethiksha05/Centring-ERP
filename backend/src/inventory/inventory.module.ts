import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { InventoryController } from "./inventory.controller.js"
import { InventoryService } from "./inventory.service.js"
import { Material } from "./material.entity.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([Material]),
  ],
  controllers: [InventoryController],
  providers: [InventoryService],
  exports: [InventoryService],
})
export class InventoryModule {}