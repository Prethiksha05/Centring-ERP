import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("suppliers")
export class Supplier {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  email: string

  @Column()
  phone: string

  @Column({ nullable: true })
  company: string

  @Column({ nullable: true })
  address: string

  @Column({ default: "active" })
  status: string
}