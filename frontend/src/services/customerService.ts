const API_URL = "http://localhost:3000/customers"

export async function getCustomers() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch customers")
  }

  return response.json()
}

export async function createCustomer(customerData: {
  name: string
  email: string
  phone: string
  company?: string
  address?: string
}) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customerData),
  })

  if (!response.ok) {
    throw new Error("Failed to create customer")
  }

  return response.json()
}