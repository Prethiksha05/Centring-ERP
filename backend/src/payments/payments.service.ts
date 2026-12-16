import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Payment } from "./entities/payment.entity.js"
import { Invoice } from "../billing/entities/invoice.entity.js"

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,

    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  async getPayments() {
    return this.paymentRepository.find({
      order: {
        id: "DESC",
      },
    })
  }

  async createPayment(data: {
    invoiceId: number
    customerId: number
    paymentDate: string
    amount: number
    paymentMethod: string
    referenceNumber?: string
    notes?: string
  }) {
    const invoice = await this.invoiceRepository.findOne({
      where: {
        id: data.invoiceId,
      },
    })

    if (!invoice) {
      throw new NotFoundException(
        "Invoice not found",
      )
    }

    const paymentAmount = Number(data.amount)

    if (paymentAmount <= 0) {
      throw new BadRequestException(
        "Payment amount must be greater than zero",
      )
    }

    if (paymentAmount > Number(invoice.balanceAmount)) {
      throw new BadRequestException(
        "Payment amount cannot exceed invoice balance",
      )
    }

    const payment = this.paymentRepository.create({
      invoiceId: data.invoiceId,
      customerId: data.customerId,
      paymentDate: data.paymentDate,
      amount: paymentAmount,
      paymentMethod: data.paymentMethod,
      referenceNumber:
        data.referenceNumber || "",
      notes: data.notes || "",
      status: "completed",
    })

    const savedPayment =
      await this.paymentRepository.save(payment)

    const newPaidAmount =
      Number(invoice.paidAmount) + paymentAmount

    const newBalance =
      Number(invoice.totalAmount) - newPaidAmount

    invoice.paidAmount = newPaidAmount
    invoice.balanceAmount =
      Math.max(newBalance, 0)

    invoice.status =
      invoice.balanceAmount === 0
        ? "paid"
        : "partially_paid"

    await this.invoiceRepository.save(invoice)

    return savedPayment
  }

  async deletePayment(id: number) {
    const payment =
      await this.paymentRepository.findOne({
        where: {
          id,
        },
      })

    if (!payment) {
      throw new NotFoundException(
        "Payment not found",
      )
    }

    const invoice =
      await this.invoiceRepository.findOne({
        where: {
          id: payment.invoiceId,
        },
      })

    if (invoice) {
      const newPaidAmount =
        Number(invoice.paidAmount) -
        Number(payment.amount)

      invoice.paidAmount =
        Math.max(newPaidAmount, 0)

      invoice.balanceAmount =
        Number(invoice.totalAmount) -
        invoice.paidAmount

      invoice.status =
        invoice.paidAmount === 0
          ? "unpaid"
          : "partially_paid"

      await this.invoiceRepository.save(invoice)
    }

    await this.paymentRepository.delete(id)

    return {
      message: "Payment deleted successfully",
    }
  }
}