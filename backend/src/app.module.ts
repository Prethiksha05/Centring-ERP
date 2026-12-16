import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { AppController } from "./app.controller.js"
import { AppService } from "./app.service.js"

import { CustomersModule } from "./customers/customers.module.js"
import { InventoryModule } from "./inventory/inventory.module.js"
import { RentalsModule } from "./rentals/rentals.module.js"
import { MaintenanceModule } from "./maintenance/maintenance.module.js"
import { ProcurementModule } from "./procurement/procurement.module.js"
import { EmployeesModule } from "./employees/employees.module.js"
import { BillingModule } from "./billing/billing.module.js"
import { PaymentsModule } from "./payments/payments.module.js"
import { ExpensesModule } from "./expenses/expenses.module.js"
import { UsersModule } from "./users/users.module.js"
import { SettingsModule } from "./settings/settings.module.js"

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",

      // KEEP YOUR EXISTING POSTGRESQL PASSWORD HERE
      password: "Prethi@123",

      database: "centring_erp",

      autoLoadEntities: true,
      synchronize: true,
    }),

    // Existing modules
    CustomersModule,
    InventoryModule,
    RentalsModule,
    MaintenanceModule,
    ProcurementModule,
    EmployeesModule,
    BillingModule,
    PaymentsModule,
    ExpensesModule,
    UsersModule,

    // New Settings module
    SettingsModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,
  ],
})
export class AppModule {}