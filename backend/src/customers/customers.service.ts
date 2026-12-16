import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Customer } from "./entities/customer.entity.js"
import { EmailService } from "../email/email.service.js"

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,

    private readonly emailService: EmailService,
  ) {}

  async getCustomers() {
    return this.customerRepository.find({
      order: {
        id: "DESC",
      },
    })
  }

  async createCustomer(customerData: {
    name: string
    email: string
    phone: string
    company?: string
    address?: string
  }) {
    const customer = this.customerRepository.create({
      name: customerData.name,
      email: customerData.email,
      phone: customerData.phone,
      company: customerData.company || "",
      address: customerData.address || "",
      status: "active",
    })

    const savedCustomer =
      await this.customerRepository.save(customer)

    try {
      await this.emailService.sendCustomerWelcomeEmail(
        savedCustomer.name,
        savedCustomer.email,
        savedCustomer.phone,
        savedCustomer.company || "",
        savedCustomer.address || "",
      )

      console.log(
        `Welcome email sent to ${savedCustomer.email}`,
      )
    } catch (error) {
      console.error(
        "Customer saved, but welcome email could not be sent:",
        error,
      )
    }

    return savedCustomer
  }
}