import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common"

import { InventoryService } from "./inventory.service.js"
import { CreateMaterialDto } from "./dto/create-material.dto.js"

@Controller("inventory")
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService,
  ) {}

  @Get()
  findAll() {
    return this.inventoryService.findAll()
  }

  @Get(":id")
  findOne(
    @Param("id", ParseIntPipe) id: number,
  ) {
    return this.inventoryService.findOne(id)
  }

  @Post()
  create(
    @Body() createMaterialDto: CreateMaterialDto,
  ) {
    return this.inventoryService.create(createMaterialDto)
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateData: Partial<CreateMaterialDto>,
  ) {
    return this.inventoryService.update(id, updateData)
  }

  @Delete(":id")
  remove(
    @Param("id", ParseIntPipe) id: number,
  ) {
    return this.inventoryService.remove(id)
  }
}