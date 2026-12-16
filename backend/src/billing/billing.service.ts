import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Invoice } from "./entities/invoice.entity.js"

@Injectable()
export class BillingService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  async getInvoices() {
    return this.invoiceRepository.find({
      order: { id: "DESC" },
    })
  }

  async createInvoice(data: {
    customerId: number
    rentalId: number
    invoiceDate: string
    dueDate: string
    subtotal: number
    tax: number
    notes?: string
  }) {
    const totalAmount =
      Number(data.subtotal) + Number(data.tax)

    const invoice = this.invoiceRepository.create({
      customerId: data.customerId,
      rentalId: data.rentalId,
      invoiceDate: data.invoiceDate,
      dueDate: data.dueDate,
      subtotal: Number(data.subtotal),
      tax: Number(data.tax),
      totalAmount,
      paidAmount: 0,
      balanceAmount: totalAmount,
      status: "unpaid",
      notes: data.notes || "",
    })

    return this.invoiceRepository.save(invoice)
  }

  async updateInvoice(
    id: number,
    data: Partial<Invoice>,
  ) {
    await this.invoiceRepository.update(id, data)

    return this.invoiceRepository.findOne({
      where: { id },
    })
  }

  async deleteInvoice(id: number) {
    await this.invoiceRepository.delete(id)

    return {
      message: "Invoice deleted successfully",
    }
  }
}