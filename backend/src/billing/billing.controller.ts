import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { BillingService } from "./billing.service.js"

@Controller("billing")
export class BillingController {
  constructor(
    private readonly billingService: BillingService,
  ) {}

  @Get("invoices")
  getInvoices() {
    return this.billingService.getInvoices()
  }

  @Post("invoices")
  createInvoice(@Body() data: any) {
    return this.billingService.createInvoice(data)
  }

  @Patch("invoices/:id")
  updateInvoice(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.billingService.updateInvoice(
      Number(id),
      data,
    )
  }

  @Delete("invoices/:id")
  deleteInvoice(@Param("id") id: string) {
    return this.billingService.deleteInvoice(
      Number(id),
    )
  }
}