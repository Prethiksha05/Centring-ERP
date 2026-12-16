import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Customer } from "./entities/customer.entity.js"
import { CustomersController } from "./customers.controller.js"
import { CustomersService } from "./customers.service.js"
import { EmailModule } from "../email/email.module.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([Customer]),
    EmailModule,
  ],

  controllers: [CustomersController],

  providers: [CustomersService],

  exports: [CustomersService],
})
export class CustomersModule {}