import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Maintenance } from "./entities/maintenance.entity.js"

@Injectable()
export class MaintenanceService {
  constructor(
    @InjectRepository(Maintenance)
    private readonly maintenanceRepository: Repository<Maintenance>,
  ) {}

  async getAll() {
    return this.maintenanceRepository.find({
      order: { id: "DESC" },
    })
  }

  async create(data: {
    materialId: number
    issue: string
    assignedTo?: string
    startDate?: string
    cost?: number
    notes?: string
  }) {
    const maintenance = this.maintenanceRepository.create({
      materialId: data.materialId,
      issue: data.issue,
      assignedTo: data.assignedTo || "",
      startDate: data.startDate || "",
      cost: data.cost || 0,
      notes: data.notes || "",
      status: "pending",
    })

    return this.maintenanceRepository.save(maintenance)
  }

  async update(id: number, data: Partial<Maintenance>) {
    await this.maintenanceRepository.update(id, data)

    return this.maintenanceRepository.findOne({
      where: { id },
    })
  }

  async delete(id: number) {
    await this.maintenanceRepository.delete(id)

    return {
      message: "Maintenance record deleted successfully",
    }
  }
}