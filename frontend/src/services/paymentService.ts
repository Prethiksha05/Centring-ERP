const API_URL = "http://localhost:3000/payments"

export type Payment = {
  id: number
  invoiceId: number
  customerId: number
  paymentDate: string
  amount: number
  paymentMethod: string
  referenceNumber?: string
  notes?: string
  status: string
}

export type CreatePaymentData = {
  invoiceId: number
  customerId: number
  paymentDate: string
  amount: number
  paymentMethod: string
  referenceNumber?: string
  notes?: string
}

export async function getPayments(): Promise<Payment[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch payments")
  }

  return response.json()
}

export async function createPayment(
  data: CreatePaymentData,
): Promise<Payment> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message || "Failed to create payment",
    )
  }

  return result
}

export async function deletePayment(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete payment")
  }

  return response.json()
}