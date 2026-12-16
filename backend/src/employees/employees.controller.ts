import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { EmployeesService } from "./employees.service.js"

@Controller("employees")
export class EmployeesController {
  constructor(
    private readonly employeesService: EmployeesService,
  ) {}

  @Get()
  getEmployees() {
    return this.employeesService.getEmployees()
  }

  @Post()
  createEmployee(@Body() data: any) {
    return this.employeesService.createEmployee(data)
  }

  @Patch(":id")
  updateEmployee(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.employeesService.updateEmployee(
      Number(id),
      data,
    )
  }

  @Delete(":id")
  deleteEmployee(@Param("id") id: string) {
    return this.employeesService.deleteEmployee(
      Number(id),
    )
  }
}