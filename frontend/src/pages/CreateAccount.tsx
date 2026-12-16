import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"

import { createUser } from "../services/userService"

function CreateAccount() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    setError("")

    if (
      !name ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.")
      return
    }

    try {
      setLoading(true)

      await createUser({
        name,
        email,
        phone,
        password,
        role: "User",
      })

      navigate("/sign-in", {
        state: {
          message:
            "Account created successfully. A welcome email has been sent.",
          email,
        },
      })
    } catch (error) {
      console.error(error)

      setError(
        error instanceof Error
          ? error.message
          : "Unable to create account.",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F8FB] px-4 py-10">
      <div className="mx-auto max-w-lg">

        <div className="mb-8 text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-[#2F80ED]">
            CENTRING ERP
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#102A43]">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-[#71899A]">
            Create your CENTRING ERP account
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8E4EC] bg-white p-8 shadow-sm">

          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                Phone
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Confirm your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#123B5D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0E304B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          <div className="mt-6 border-t border-[#E8EEF2] pt-6 text-center">
            <p className="text-sm text-[#71899A]">
              Already have an account?
            </p>

            <Link
              to="/sign-in"
              className="mt-2 inline-block text-sm font-bold text-[#2F80ED] hover:underline"
            >
              Sign In
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default CreateAccount