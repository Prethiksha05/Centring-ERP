import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Rental } from "./entities/rental.entity.js"
import { RentalsController } from "./rentals.controller.js"
import { RentalsService } from "./rentals.service.js"

@Module({
  imports: [
    TypeOrmModule.forFeature([Rental]),
  ],

  controllers: [
    RentalsController,
  ],

  providers: [
    RentalsService,
  ],

  exports: [
    RentalsService,
  ],
})
export class RentalsModule {}