const API_URL = "http://localhost:3000/procurement"

export type Supplier = {
  id: number
  name: string
  email: string
  phone: string
  company?: string
  address?: string
  status: string
}

export type Purchase = {
  id: number
  supplierId: number
  materialId: number
  quantity: number
  totalAmount: number
  status: string
  purchaseDate: string
  notes?: string
}

export async function getSuppliers(): Promise<Supplier[]> {
  const response = await fetch(`${API_URL}/suppliers`)

  if (!response.ok) {
    throw new Error("Failed to fetch suppliers")
  }

  return response.json()
}

export async function createSupplier(data: {
  name: string
  email: string
  phone: string
  company?: string
  address?: string
}): Promise<Supplier> {
  const response = await fetch(`${API_URL}/suppliers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create supplier")
  }

  return response.json()
}

export async function getPurchases(): Promise<Purchase[]> {
  const response = await fetch(`${API_URL}/purchases`)

  if (!response.ok) {
    throw new Error("Failed to fetch purchases")
  }

  return response.json()
}

export async function createPurchase(data: {
  supplierId: number
  materialId: number
  quantity: number
  totalAmount: number
  purchaseDate: string
  notes?: string
}): Promise<Purchase> {
  const response = await fetch(`${API_URL}/purchases`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create purchase")
  }

  return response.json()
}

export async function updatePurchase(
  id: number,
  data: Partial<Purchase>,
): Promise<Purchase> {
  const response = await fetch(`${API_URL}/purchases/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update purchase")
  }

  return response.json()
}

export async function deletePurchase(id: number) {
  const response = await fetch(`${API_URL}/purchases/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete purchase")
  }

  return response.json()
}