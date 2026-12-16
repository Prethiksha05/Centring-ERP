import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("rentals")
export class Rental {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  customerId: number

  @Column()
  materialId: number

  @Column()
  quantity: number

  @Column()
  rentalDate: string

  @Column()
  expectedReturnDate: string

  @Column({ nullable: true })
  actualReturnDate: string

  @Column({ default: "active" })
  status: string

  @Column({ default: 0 })
  rentalAmount: number

  @Column({ nullable: true })
  notes: string
}