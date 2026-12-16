import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Supplier } from "./entities/supplier.entity.js"
import { Purchase } from "./entities/purchase.entity.js"
import { ProcurementController } from "./procurement.controller.js"
import { ProcurementService } from "./procurement.service.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Supplier,
      Purchase,
    ]),
  ],

  controllers: [
    ProcurementController,
  ],

  providers: [
    ProcurementService,
  ],

  exports: [
    ProcurementService,
  ],
})
export class ProcurementModule {}