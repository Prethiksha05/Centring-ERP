const API_URL = "http://localhost:3000/inventory"

export type Material = {
  id: number
  name: string
  category: string
  quantity: number
  availableQuantity: number
  rentedQuantity: number
  maintenanceQuantity: number
  status: string
  description?: string
}

export type CreateMaterialData = {
  name: string
  category: string
  quantity: number
  description?: string
}

export async function getMaterials(): Promise<Material[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch inventory")
  }

  return response.json()
}

export async function createMaterial(
  material: CreateMaterialData,
): Promise<Material> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(material),
  })

  if (!response.ok) {
    throw new Error("Failed to create material")
  }

  return response.json()
}

export async function updateMaterial(
  id: number,
  material: Partial<CreateMaterialData>,
): Promise<Material> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(material),
  })

  if (!response.ok) {
    throw new Error("Failed to update material")
  }

  return response.json()
}

export async function deleteMaterial(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete material")
  }

  return response.json()
}