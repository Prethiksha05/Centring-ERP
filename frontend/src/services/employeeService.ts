const API_URL = "http://localhost:3000/employees"

export type Employee = {
  id: number
  name: string
  email: string
  phone: string
  department: string
  designation: string
  status: string
  joiningDate?: string
  address?: string
}

export type CreateEmployeeData = {
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate?: string
  address?: string
}

export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch employees")
  }

  return response.json()
}

export async function createEmployee(
  data: CreateEmployeeData,
): Promise<Employee> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create employee")
  }

  return response.json()
}

export async function updateEmployee(
  id: number,
  data: Partial<Employee>,
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update employee")
  }

  return response.json()
}

export async function deleteEmployee(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete employee")
  }

  return response.json()
}