import { FormEvent, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"

import { loginUser } from "../services/userService"

function SignIn() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState(
    location.state?.email || "",
  )
  const [password, setPassword] = useState("")

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    setError("")

    if (!email || !password) {
      setError("Please enter your email and password.")
      return
    }

    try {
      setLoading(true)

      const user = await loginUser(
        email,
        password,
      )

      localStorage.setItem(
        "centringUser",
        JSON.stringify(user),
      )

      navigate("/dashboard")
    } catch (error) {
      console.error(error)

      setError(
        error instanceof Error
          ? error.message
          : "Unable to sign in.",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F8FB] px-4 py-10">
      <div className="mx-auto max-w-md">

        <div className="mb-8 text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-[#2F80ED]">
            CENTRING ERP
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#102A43]">
            Sign In
          </h1>

          <p className="mt-2 text-sm text-[#71899A]">
            Sign in to your CENTRING ERP account
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8E4EC] bg-white p-8 shadow-sm">

          {location.state?.message && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {location.state.message}
            </div>
          )}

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
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#123B5D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0E304B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <div className="mt-6 border-t border-[#E8EEF2] pt-6 text-center">
            <p className="text-sm text-[#71899A]">
              Don't have an account?
            </p>

            <Link
              to="/create-account"
              className="mt-2 inline-block text-sm font-bold text-[#2F80ED] hover:underline"
            >
              Create Account
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default SignIn