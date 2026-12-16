const API_URL = "http://localhost:3000/billing/invoices"

export type Invoice = {
  id: number
  customerId: number
  rentalId: number
  invoiceDate: string
  dueDate: string
  subtotal: number
  tax: number
  totalAmount: number
  paidAmount: number
  balanceAmount: number
  status: string
  notes?: string
}

export type CreateInvoiceData = {
  customerId: number
  rentalId: number
  invoiceDate: string
  dueDate: string
  subtotal: number
  tax: number
  notes?: string
}

export async function getInvoices(): Promise<Invoice[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch invoices")
  }

  return response.json()
}

export async function createInvoice(
  data: CreateInvoiceData,
): Promise<Invoice> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create invoice")
  }

  return response.json()
}

export async function updateInvoice(
  id: number,
  data: Partial<Invoice>,
): Promise<Invoice> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update invoice")
  }

  return response.json()
}

export async function deleteInvoice(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete invoice")
  }

  return response.json()
}