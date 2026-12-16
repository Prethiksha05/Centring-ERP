import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { RentalsService } from "./rentals.service.js"

@Controller("rentals")
export class RentalsController {
  constructor(
    private readonly rentalsService: RentalsService,
  ) {}

  @Get()
  getRentals() {
    return this.rentalsService.getRentals()
  }

  @Post()
  createRental(@Body() data: any) {
    return this.rentalsService.createRental(data)
  }

  @Patch(":id")
  updateRental(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.rentalsService.updateRental(
      Number(id),
      data,
    )
  }

  @Delete(":id")
  deleteRental(@Param("id") id: string) {
    return this.rentalsService.deleteRental(
      Number(id),
    )
  }
}