const API_URL = "http://localhost:3000/expenses"

export type Expense = {
  id: number
  category: string
  description: string
  amount: number
  expenseDate: string
  paymentMethod: string
  status: string
  notes: string
}

export async function getExpenses(): Promise<Expense[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch expenses")
  }

  return response.json()
}

export async function createExpense(data: {
  category: string
  description: string
  amount: number
  expenseDate: string
  paymentMethod: string
  notes?: string
}) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create expense")
  }

  return response.json()
}

export async function updateExpense(
  id: number,
  data: Partial<Expense>,
) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update expense")
  }

  return response.json()
}

export async function deleteExpense(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete expense")
  }

  return response.json()
}