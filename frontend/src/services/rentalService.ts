const API_URL = "http://localhost:3000/rentals"

export type Rental = {
  id: number
  customerId: number
  materialId: number
  quantity: number
  rentalDate: string
  expectedReturnDate: string
  actualReturnDate?: string
  status: string
  rentalAmount: number
  notes?: string
}

export type CreateRentalData = {
  customerId: number
  materialId: number
  quantity: number
  rentalDate: string
  expectedReturnDate: string
  rentalAmount: number
  notes?: string
}

export async function getRentals(): Promise<Rental[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch rentals")
  }

  return response.json()
}

export async function createRental(
  rentalData: CreateRentalData,
): Promise<Rental> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(rentalData),
  })

  if (!response.ok) {
    throw new Error("Failed to create rental")
  }

  return response.json()
}

export async function updateRental(
  id: number,
  rentalData: Partial<Rental>,
): Promise<Rental> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(rentalData),
  })

  if (!response.ok) {
    throw new Error("Failed to update rental")
  }

  return response.json()
}

export async function deleteRental(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete rental")
  }

  return response.json()
}