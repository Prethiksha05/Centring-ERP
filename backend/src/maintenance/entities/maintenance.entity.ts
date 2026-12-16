import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm"

@Entity("maintenance")
export class Maintenance {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  materialId: number

  @Column()
  issue: string

  @Column({ default: "pending" })
  status: string

  @Column({ nullable: true })
  assignedTo: string

  @Column({ nullable: true })
  startDate: string

  @Column({ nullable: true })
  completionDate: string

  @Column({ default: 0 })
  cost: number

  @Column({ nullable: true })
  notes: string
}