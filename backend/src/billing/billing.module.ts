import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Invoice } from "./entities/invoice.entity.js"
import { BillingController } from "./billing.controller.js"
import { BillingService } from "./billing.service.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([Invoice]),
  ],

  controllers: [
    BillingController,
  ],

  providers: [
    BillingService,
  ],

  exports: [
    BillingService,
  ],
})
export class BillingModule {}