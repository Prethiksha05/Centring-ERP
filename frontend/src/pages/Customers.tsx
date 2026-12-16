import { useEffect, useMemo, useState } from "react"

import {
  createCustomer,
  getCustomers,
} from "../services/customerService"

type Customer = {
  id: number
  name: string
  email: string
  phone: string
  company?: string
  address?: string
  status: string
}

type FormData = {
  name: string
  email: string
  phone: string
  company: string
  address: string
}

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  address: "",
}

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState<FormData>(emptyForm)

  async function loadCustomers() {
    try {
      setLoading(true)
      setError("")

      const data = await getCustomers()
      setCustomers(data)
    } catch {
      setError("Unable to load customers.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCustomers()
  }, [])

  const filteredCustomers = useMemo(() => {
    const value = search.toLowerCase()

    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(value) ||
        customer.email.toLowerCase().includes(value) ||
        customer.phone.toLowerCase().includes(value) ||
        (customer.company || "").toLowerCase().includes(value),
    )
  }, [customers, search])

  const activeCustomers = customers.filter(
    (customer) => customer.status === "active",
  ).length

  function openAddModal() {
    setForm(emptyForm)
    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    setForm(emptyForm)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (!form.name || !form.email || !form.phone) {
      alert("Please fill in name, email and phone.")
      return
    }

    try {
      await createCustomer({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        address: form.address,
      })

      closeModal()
      await loadCustomers()
    } catch {
      alert("Unable to create customer.")
    }
  }

  return (
    <div className="min-h-full bg-[#F7FAFC] p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
              Operations
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#102A43]">
              Customers
            </h1>

            <p className="mt-1 text-sm text-[#71899A]">
              Manage customer information and relationships.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D2F49]"
          >
            + Add Customer
          </button>
        </div>

        {/* SUMMARY CARDS */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Total Customers
            </p>

            <p className="mt-2 text-3xl font-bold text-[#102A43]">
              {customers.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Active Customers
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {activeCustomers}
            </p>
          </div>

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Search Results
            </p>

            <p className="mt-2 text-3xl font-bold text-[#2F80ED]">
              {filteredCustomers.length}
            </p>
          </div>

        </div>

        {/* CUSTOMER TABLE */}
        <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white">

          <div className="flex flex-col gap-4 border-b border-[#E8EEF2] p-5 md:flex-row md:items-center md:justify-between">

            <div>
              <h2 className="font-bold text-[#102A43]">
                Customer Records
              </h2>

              <p className="mt-1 text-xs text-[#8A9CAA]">
                Customer information from PostgreSQL
              </p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customers..."
              className="h-10 w-full rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm outline-none focus:border-[#2F80ED] md:w-72"
            />

          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-[#71899A]">
              Loading customers...
            </div>
          ) : error ? (
            <div className="p-10 text-center text-sm text-red-600">
              {error}
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div className="p-12 text-center">

              <p className="font-semibold text-[#102A43]">
                No customers found
              </p>

              <p className="mt-2 text-sm text-[#71899A]">
                Add your first customer to get started.
              </p>

              <button
                type="button"
                onClick={openAddModal}
                className="mt-5 rounded-lg bg-[#2F80ED] px-5 py-2.5 text-sm font-bold text-white"
              >
                Add Customer
              </button>

            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[900px] text-left">

                <thead>
                  <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD]">

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Customer
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Email
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Phone
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Company
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Status
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {filteredCustomers.map((customer) => (

                    <tr
                      key={customer.id}
                      className="border-b border-[#E8EEF2] last:border-0 hover:bg-[#FAFCFE]"
                    >

                      <td className="px-5 py-4">

                        <p className="font-semibold text-[#102A43]">
                          {customer.name}
                        </p>

                        {customer.address && (
                          <p className="mt-1 max-w-xs truncate text-xs text-[#8A9CAA]">
                            {customer.address}
                          </p>
                        )}

                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {customer.email}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {customer.phone}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {customer.company || "-"}
                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            customer.status === "active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {customer.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>

      {/* ADD CUSTOMER MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/40 p-4">

          <div className="my-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 border-b border-[#E8EEF2] bg-white px-6 py-5">

              <h2 className="text-xl font-bold text-[#102A43]">
                Add Customer
              </h2>

              <p className="mt-1 text-sm text-[#71899A]">
                Enter the customer details below.
              </p>

            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >

              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Full Name
                </label>

                <input
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      name: event.target.value,
                    })
                  }
                  placeholder="Example: Raj Kumar"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Email
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      email: event.target.value,
                    })
                  }
                  placeholder="Example: raj@example.com"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/10"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      phone: event.target.value,
                    })
                  }
                  placeholder="Example: 9876543210"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/10"
                />
              </div>

              {/* COMPANY */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Company
                </label>

                <input
                  type="text"
                  value={form.company}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      company: event.target.value,
                    })
                  }
                  placeholder="Optional"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/10"
                />
              </div>

              {/* ADDRESS */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Address
                </label>

                <textarea
                  value={form.address}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      address: event.target.value,
                    })
                  }
                  placeholder="Customer address"
                  rows={4}
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/10"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex justify-end gap-3 border-t border-[#E8EEF2] pt-5">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-[#D8E4EC] px-5 py-2.5 text-sm font-bold text-[#526B7A] transition hover:bg-[#F3F8FC]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0D2F49]"
                >
                  Add Customer
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default Customers