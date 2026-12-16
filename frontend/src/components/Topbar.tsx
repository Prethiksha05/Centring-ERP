import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

type User = {
  name: string
  email: string
  phone: string
  role: string
}

function Topbar() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("centringUser")

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem("centringUser")
    navigate("/sign-in")
  }

  const displayName = user?.name || "User"
  const displayRole = user?.role || "User"

  return (
    <header className="flex h-20 items-center justify-between border-b border-[#D8E4EC] bg-white px-6 lg:px-8">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
          CENTRING ERP
        </p>

        <h2 className="mt-1 text-lg font-bold text-[#102A43]">
          Business Management
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:block">
          <input
            type="text"
            placeholder="Search..."
            className="h-10 w-60 rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm text-[#102A43] outline-none transition placeholder:text-[#8A9CAA] focus:border-[#2F80ED] focus:bg-white focus:ring-4 focus:ring-[#2F80ED]/10"
          />
        </div>

        <button
          type="button"
          className="relative flex h-10 items-center rounded-lg border border-[#D8E4EC] bg-white px-4 text-sm font-semibold text-[#526B7A] transition hover:bg-[#F3F8FC]"
        >
          Notifications

          <span className="ml-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2F80ED] px-1 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <div className="relative border-l border-[#D8E4EC] pl-4">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-[#F3F8FC]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#123B5D] text-sm font-bold text-white">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-bold text-[#102A43]">
                {displayName}
              </p>

              <p className="text-xs text-[#71899A]">
                {displayRole}
              </p>
            </div>

            <span className="text-xs text-[#71899A]">
              ▾
            </span>
          </button>

          {open && (
            <div className="absolute right-0 top-14 z-50 w-56 rounded-xl border border-[#D8E4EC] bg-white p-2 shadow-xl">
              <div className="border-b border-[#E8EEF2] px-3 py-3">
                <p className="text-sm font-bold text-[#102A43]">
                  {displayName}
                </p>

                <p className="mt-1 text-xs text-[#71899A]">
                  {user?.email}
                </p>
              </div>

              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-lg px-3 py-2.5 text-sm font-medium text-[#526B7A] transition hover:bg-[#F3F8FC] hover:text-[#123B5D]"
              >
                My Profile
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-1 w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Topbar