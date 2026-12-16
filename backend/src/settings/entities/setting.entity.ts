import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("settings")
export class Setting {
  @PrimaryGeneratedColumn()
  id: number

  // Business settings
  @Column({ default: "CENTRING ERP" })
  companyName: string

  @Column({ nullable: true })
  companyEmail: string

  @Column({ nullable: true })
  companyPhone: string

  @Column({ nullable: true })
  companyAddress: string

  // Localization
  @Column({ default: "INR" })
  currency: string

  @Column({ default: "Asia/Kolkata" })
  timezone: string

  @Column({ default: "DD/MM/YYYY" })
  dateFormat: string

  @Column({ default: "metric" })
  measurementUnit: string

  // Notifications
  @Column({ default: true })
  emailNotifications: boolean

  @Column({ default: true })
  rentalNotifications: boolean

  @Column({ default: true })
  paymentNotifications: boolean

  @Column({ default: true })
  lowStockNotifications: boolean

  // Document numbering
  @Column({ default: "QUO-" })
  quotationPrefix: string

  @Column({ default: "REN-" })
  rentalPrefix: string

  @Column({ default: "INV-" })
  invoicePrefix: string

  @Column({ default: "PAY-" })
  paymentPrefix: string

  @Column({ default: "PO-" })
  purchasePrefix: string

  // Feature flags
  @Column({ default: true })
  customerPortalEnabled: boolean

  @Column({ default: true })
  websiteEnquiriesEnabled: boolean

  @Column({ default: true })
  maintenanceEnabled: boolean

  // Backup status
  @Column({ default: "Not configured" })
  backupStatus: string

  @Column({ nullable: true })
  lastBackupAt: string
}