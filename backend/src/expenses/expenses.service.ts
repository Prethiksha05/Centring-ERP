import { Injectable } from "@nestjs/common"

import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Expense } from "./entities/expense.entity.js"

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepository: Repository<Expense>,
  ) {}

  async getExpenses() {
    return this.expenseRepository.find({
      order: {
        id: "DESC",
      },
    })
  }

  async createExpense(data: {
    category: string
    description: string
    amount: number
    expenseDate: string
    paymentMethod: string
    notes?: string
  }) {
    const expense = this.expenseRepository.create({
      category: data.category,
      description: data.description,
      amount: Number(data.amount),
      expenseDate: data.expenseDate,
      paymentMethod: data.paymentMethod,
      status: "paid",
      notes: data.notes || "",
    })

    return this.expenseRepository.save(expense)
  }

  async updateExpense(
    id: number,
    data: Partial<Expense>,
  ) {
    await this.expenseRepository.update(id, data)

    return this.expenseRepository.findOne({
      where: {
        id,
      },
    })
  }

  async deleteExpense(id: number) {
    await this.expenseRepository.delete(id)

    return {
      message: "Expense deleted successfully",
    }
  }
}