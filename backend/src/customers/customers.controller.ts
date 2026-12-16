import { Body, Controller, Get, Post } from '@nestjs/common'
import { CustomersService } from './customers.service.js'

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  getCustomers() {
    return this.customersService.getCustomers()
  }

  @Post()
  createCustomer(@Body() customerData: any) {
    return this.customersService.createCustomer(customerData)
  }
}