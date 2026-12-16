import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("invoices")
export class Invoice {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  customerId: number

  @Column()
  rentalId: number

  @Column()
  invoiceDate: string

  @Column()
  dueDate: string

  @Column({ default: 0 })
  subtotal: number

  @Column({ default: 0 })
  tax: number

  @Column({ default: 0 })
  totalAmount: number

  @Column({ default: 0 })
  paidAmount: number

  @Column({ default: 0 })
  balanceAmount: number

  @Column({ default: "unpaid" })
  status: string

  @Column({ nullable: true })
  notes: string
}