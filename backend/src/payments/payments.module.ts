import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Payment } from "./entities/payment.entity.js"
import { Invoice } from "../billing/entities/invoice.entity.js"

import { PaymentsController } from "./payments.controller.js"
import { PaymentsService } from "./payments.service.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Payment,
      Invoice,
    ]),
  ],

  controllers: [
    PaymentsController,
  ],

  providers: [
    PaymentsService,
  ],

  exports: [
    PaymentsService,
  ],
})
export class PaymentsModule {}