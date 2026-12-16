import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Supplier } from "./entities/supplier.entity.js"
import { Purchase } from "./entities/purchase.entity.js"

@Injectable()
export class ProcurementService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,

    @InjectRepository(Purchase)
    private readonly purchaseRepository: Repository<Purchase>,
  ) {}

  async getSuppliers() {
    return this.supplierRepository.find({
      order: { id: "DESC" },
    })
  }

  async createSupplier(data: {
    name: string
    email: string
    phone: string
    company?: string
    address?: string
  }) {
    const supplier = this.supplierRepository.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || "",
      address: data.address || "",
      status: "active",
    })

    return this.supplierRepository.save(supplier)
  }

  async getPurchases() {
    return this.purchaseRepository.find({
      order: { id: "DESC" },
    })
  }

  async createPurchase(data: {
    supplierId: number
    materialId: number
    quantity: number
    totalAmount: number
    purchaseDate: string
    notes?: string
  }) {
    const purchase = this.purchaseRepository.create({
      supplierId: data.supplierId,
      materialId: data.materialId,
      quantity: data.quantity,
      totalAmount: data.totalAmount,
      purchaseDate: data.purchaseDate,
      notes: data.notes || "",
      status: "pending",
    })

    return this.purchaseRepository.save(purchase)
  }

  async updatePurchase(
    id: number,
    data: Partial<Purchase>,
  ) {
    await this.purchaseRepository.update(id, data)

    return this.purchaseRepository.findOne({
      where: { id },
    })
  }

  async deletePurchase(id: number) {
    await this.purchaseRepository.delete(id)

    return {
      message: "Purchase deleted successfully",
    }
  }
}