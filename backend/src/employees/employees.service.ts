import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"

import { Employee } from "./entities/employee.entity.js"

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  async getEmployees() {
    return this.employeeRepository.find({
      order: { id: "DESC" },
    })
  }

  async createEmployee(data: {
    name: string
    email: string
    phone: string
    department: string
    designation: string
    joiningDate?: string
    address?: string
  }) {
    const employee = this.employeeRepository.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      department: data.department,
      designation: data.designation,
      joiningDate: data.joiningDate || "",
      address: data.address || "",
      status: "active",
    })

    return this.employeeRepository.save(employee)
  }

  async updateEmployee(
    id: number,
    data: Partial<Employee>,
  ) {
    await this.employeeRepository.update(id, data)

    return this.employeeRepository.findOne({
      where: { id },
    })
  }

  async deleteEmployee(id: number) {
    await this.employeeRepository.delete(id)

    return {
      message: "Employee deleted successfully",
    }
  }
}