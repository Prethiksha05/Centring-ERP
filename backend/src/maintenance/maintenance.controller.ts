import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common"

import { MaintenanceService } from "./maintenance.service.js"

@Controller("maintenance")
export class MaintenanceController {
  constructor(
    private readonly maintenanceService: MaintenanceService,
  ) {}

  @Get()
  getAll() {
    return this.maintenanceService.getAll()
  }

  @Post()
  create(@Body() data: any) {
    return this.maintenanceService.create(data)
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() data: any,
  ) {
    return this.maintenanceService.update(
      Number(id),
      data,
    )
  }

  @Delete(":id")
  delete(@Param("id") id: string) {
    return this.maintenanceService.delete(Number(id))
  }
}