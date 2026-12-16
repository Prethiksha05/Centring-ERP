import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("expenses")
export class Expense {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  category: string

  @Column()
  description: string

  @Column()
  amount: number

  @Column()
  expenseDate: string

  @Column({ default: "cash" })
  paymentMethod: string

  @Column({ default: "paid" })
  status: string

  @Column({ nullable: true })
  notes: string
}