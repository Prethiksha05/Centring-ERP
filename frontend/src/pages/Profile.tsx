import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

type User = {
  name: string
  email: string
  phone: string
  role: string
}

function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("centringUser")

    if (!savedUser) {
      navigate("/sign-in")
      return
    }

    setUser(JSON.parse(savedUser))
  }, [navigate])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F7FAFC] p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
          Account
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#102A43]">
          My Profile
        </h1>

        <p className="mt-1 text-sm text-[#71899A]">
          Your CENTRING ERP account information.
        </p>

        <div className="mt-8 rounded-2xl border border-[#D8E4EC] bg-white">
          <div className="border-b border-[#E8EEF2] p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#102A43]">
                  {user.name}
                </h2>

                <p className="mt-1 text-sm text-[#71899A]">
                  {user.role}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                Full Name
              </p>

              <p className="mt-2 font-semibold text-[#102A43]">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                Email
              </p>

              <p className="mt-2 font-semibold text-[#102A43]">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                Phone
              </p>

              <p className="mt-2 font-semibold text-[#102A43]">
                {user.phone}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                Role
              </p>

              <p className="mt-2 font-semibold text-[#102A43]">
                {user.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile