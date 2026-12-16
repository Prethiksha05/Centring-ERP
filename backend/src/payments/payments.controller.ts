import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from "@nestjs/common"

import { PaymentsService } from "./payments.service.js"

@Controller("payments")
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
  ) {}

  @Get()
  getPayments() {
    return this.paymentsService.getPayments()
  }

  @Post()
  createPayment(@Body() data: any) {
    return this.paymentsService.createPayment(data)
  }

  @Delete(":id")
  deletePayment(@Param("id") id: string) {
    return this.paymentsService.deletePayment(
      Number(id),
    )
  }
}