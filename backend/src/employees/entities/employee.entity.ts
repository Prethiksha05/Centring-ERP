import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("employees")
export class Employee {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  email: string

  @Column()
  phone: string

  @Column()
  department: string

  @Column()
  designation: string

  @Column({ default: "active" })
  status: string

  @Column({ nullable: true })
  joiningDate: string

  @Column({ nullable: true })
  address: string
}