import { Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Material } from "./material.entity.js"
import { CreateMaterialDto } from "./dto/create-material.dto.js"

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Material)
    private readonly materialRepository: Repository<Material>,
  ) {}

  async findAll() {
    return this.materialRepository.find({
      order: {
        id: "DESC",
      },
    })
  }

  async findOne(id: number) {
    const material = await this.materialRepository.findOne({
      where: { id },
    })

    if (!material) {
      throw new NotFoundException("Material not found")
    }

    return material
  }

  async create(createMaterialDto: CreateMaterialDto) {
    const quantity = Number(createMaterialDto.quantity)

    const material = this.materialRepository.create({
      name: createMaterialDto.name,
      category: createMaterialDto.category,
      quantity,
      availableQuantity: quantity,
      rentedQuantity: 0,
      maintenanceQuantity: 0,
      status: quantity > 0 ? "available" : "out-of-stock",
      description: createMaterialDto.description || "",
    })

    return this.materialRepository.save(material)
  }

  async update(
    id: number,
    updateData: Partial<CreateMaterialDto>,
  ) {
    const material = await this.findOne(id)

    if (updateData.name !== undefined) {
      material.name = updateData.name
    }

    if (updateData.category !== undefined) {
      material.category = updateData.category
    }

    if (updateData.quantity !== undefined) {
      const newQuantity = Number(updateData.quantity)
      const difference = newQuantity - material.quantity

      material.quantity = newQuantity

      material.availableQuantity = Math.max(
        0,
        material.availableQuantity + difference,
      )

      material.status =
        material.availableQuantity > 0
          ? "available"
          : "out-of-stock"
    }

    if (updateData.description !== undefined) {
      material.description = updateData.description
    }

    return this.materialRepository.save(material)
  }

  async remove(id: number) {
    const material = await this.findOne(id)

    await this.materialRepository.remove(material)

    return {
      message: "Material deleted successfully",
    }
  }
}