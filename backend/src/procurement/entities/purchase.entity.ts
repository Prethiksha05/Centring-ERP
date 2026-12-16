import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("purchases")
export class Purchase {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  supplierId: number

  @Column()
  materialId: number

  @Column()
  quantity: number

  @Column({ default: 0 })
  totalAmount: number

  @Column({ default: "pending" })
  status: string

  @Column()
  purchaseDate: string

  @Column({ nullable: true })
  notes: string
}