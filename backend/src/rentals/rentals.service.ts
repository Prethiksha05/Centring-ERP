import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Rental } from "./entities/rental.entity.js"

@Injectable()
export class RentalsService {
  constructor(
    @InjectRepository(Rental)
    private readonly rentalRepository: Repository<Rental>,
  ) {}

  async getRentals() {
    return this.rentalRepository.find({
      order: {
        id: "DESC",
      },
    })
  }

  async createRental(data: {
    customerId: number
    materialId: number
    quantity: number
    rentalDate: string
    expectedReturnDate: string
    rentalAmount: number
    notes?: string
  }) {
    const rental = this.rentalRepository.create({
      customerId: data.customerId,
      materialId: data.materialId,
      quantity: data.quantity,
      rentalDate: data.rentalDate,
      expectedReturnDate: data.expectedReturnDate,
      rentalAmount: data.rentalAmount,
      notes: data.notes || "",
      status: "active",
    })

    return this.rentalRepository.save(rental)
  }

  async updateRental(
    id: number,
    data: Partial<Rental>,
  ) {
    await this.rentalRepository.update(id, data)

    return this.rentalRepository.findOne({
      where: { id },
    })
  }

  async deleteRental(id: number) {
    await this.rentalRepository.delete(id)

    return {
      message: "Rental deleted successfully",
    }
  }
}