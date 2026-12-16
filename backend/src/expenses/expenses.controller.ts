import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { ExpensesService } from "./expenses.service.js"

@Controller("expenses")
export class ExpensesController {
  constructor(
    private readonly expensesService: ExpensesService,
  ) {}

  @Get()
  getExpenses() {
    return this.expensesService.getExpenses()
  }

  @Post()
  createExpense(@Body() data: any) {
    return this.expensesService.createExpense(data)
  }

  @Patch(":id")
  updateExpense(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.expensesService.updateExpense(
      Number(id),
      data,
    )
  }

  @Delete(":id")
  deleteExpense(
    @Param("id") id: string,
  ) {
    return this.expensesService.deleteExpense(
      Number(id),
    )
  }
}