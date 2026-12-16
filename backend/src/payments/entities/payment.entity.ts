import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("payments")
export class Payment {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  invoiceId: number

  @Column()
  customerId: number

  @Column()
  paymentDate: string

  @Column({ default: 0 })
  amount: number

  @Column({ default: "cash" })
  paymentMethod: string

  @Column({ nullable: true })
  referenceNumber: string

  @Column({ nullable: true })
  notes: string

  @Column({ default: "completed" })
  status: string
}