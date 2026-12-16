import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("materials")
export class Material {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  category: string

  @Column({ default: 0 })
  quantity: number

  @Column({ default: 0 })
  availableQuantity: number

  @Column({ default: 0 })
  rentedQuantity: number

  @Column({ default: 0 })
  maintenanceQuantity: number

  @Column({ default: "available" })
  status: string

  @Column({ nullable: true })
  description: string
}