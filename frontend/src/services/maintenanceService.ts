const API_URL = "http://localhost:3000/maintenance"

export type Maintenance = {
  id: number
  materialId: number
  issue: string
  status: string
  assignedTo?: string
  startDate?: string
  completionDate?: string
  cost: number
  notes?: string
}

export type CreateMaintenanceData = {
  materialId: number
  issue: string
  assignedTo?: string
  startDate?: string
  cost?: number
  notes?: string
}

export async function getMaintenance(): Promise<Maintenance[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch maintenance records")
  }

  return response.json()
}

export async function createMaintenance(
  data: CreateMaintenanceData,
): Promise<Maintenance> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create maintenance record")
  }

  return response.json()
}

export async function updateMaintenance(
  id: number,
  data: Partial<Maintenance>,
): Promise<Maintenance> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update maintenance record")
  }

  return response.json()
}

export async function deleteMaintenance(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete maintenance record")
  }

  return response.json()
}