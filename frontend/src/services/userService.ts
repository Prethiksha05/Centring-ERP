const API_URL = "http://localhost:3000/users"

export type CreateUserData = {
  name: string
  email: string
  phone: string
  password: string
  role?: string
}

export type CreatedUser = {
  id: number
  name: string
  email: string
  phone: string
  role: string
  status: string
}

export async function createUser(
  userData: CreateUserData,
): Promise<CreatedUser> {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data?.message || "Failed to create account",
    )
  }

  return data.user
}

export async function loginUser(
  email: string,
  password: string,
): Promise<CreatedUser> {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data?.message || "Invalid email or password",
    )
  }

  return data.user
}