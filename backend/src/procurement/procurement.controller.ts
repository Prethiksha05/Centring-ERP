import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { ProcurementService } from "./procurement.service.js"

@Controller("procurement")
export class ProcurementController {
  constructor(
    private readonly procurementService: ProcurementService,
  ) {}

  @Get("suppliers")
  getSuppliers() {
    return this.procurementService.getSuppliers()
  }

  @Post("suppliers")
  createSupplier(@Body() data: any) {
    return this.procurementService.createSupplier(data)
  }

  @Get("purchases")
  getPurchases() {
    return this.procurementService.getPurchases()
  }

  @Post("purchases")
  createPurchase(@Body() data: any) {
    return this.procurementService.createPurchase(data)
  }

  @Patch("purchases/:id")
  updatePurchase(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.procurementService.updatePurchase(
      Number(id),
      data,
    )
  }

  @Delete("purchases/:id")
  deletePurchase(@Param("id") id: string) {
    return this.procurementService.deletePurchase(
      Number(id),
    )
  }
}