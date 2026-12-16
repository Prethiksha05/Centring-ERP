import { useEffect, useState } from "react"

import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
  type Employee,
} from "../services/employeeService"

type FormData = {
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
  address: string
}

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  address: "",
}

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [loading, setLoading] = useState(true)

  async function loadEmployees() {
    try {
      setLoading(true)
      const data = await getEmployees()
      setEmployees(data)
    } catch (error) {
      console.error(error)
      alert("Failed to load employees")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEditModal(employee: Employee) {
    setEditingId(employee.id)

    setForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      joiningDate: employee.joiningDate || "",
      address: employee.address || "",
    })

    setShowModal(true)
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      if (editingId) {
        await updateEmployee(editingId, form)
      } else {
        await createEmployee(form)
      }

      setShowModal(false)
      setForm(emptyForm)
      setEditingId(null)

      await loadEmployees()
    } catch (error) {
      console.error(error)
      alert("Failed to save employee")
    }
  }

  async function handleToggleStatus(employee: Employee) {
    try {
      await updateEmployee(employee.id, {
        status:
          employee.status === "active"
            ? "inactive"
            : "active",
      })

      await loadEmployees()
    } catch (error) {
      console.error(error)
      alert("Failed to update employee status")
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this employee?")) {
      return
    }

    try {
      await deleteEmployee(id)
      await loadEmployees()
    } catch (error) {
      console.error(error)
      alert("Failed to delete employee")
    }
  }

  const filteredEmployees = employees.filter((employee) => {
    const text = search.toLowerCase()

    return (
      employee.name.toLowerCase().includes(text) ||
      employee.email.toLowerCase().includes(text) ||
      employee.department.toLowerCase().includes(text) ||
      employee.designation.toLowerCase().includes(text)
    )
  })

  const activeCount = employees.filter(
    (employee) => employee.status === "active",
  ).length

  const inactiveCount = employees.filter(
    (employee) => employee.status !== "active",
  ).length

  const departments = new Set(
    employees.map((employee) => employee.department),
  ).size

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F80ED]">
            Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#102A43]">
            Employees
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Manage employees, departments and workforce information.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0D2F49]"
        >
          + Add Employee
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Total Employees
          </p>
          <p className="mt-2 text-3xl font-bold text-[#102A43]">
            {employees.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Active
          </p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {activeCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Inactive
          </p>
          <p className="mt-2 text-3xl font-bold text-red-500">
            {inactiveCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Departments
          </p>
          <p className="mt-2 text-3xl font-bold text-[#2F80ED]">
            {departments}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E8EEF2] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-bold text-[#102A43]">
              Employee Directory
            </h2>

            <p className="mt-1 text-xs text-[#71899A]">
              {filteredEmployees.length} employees found
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search employees..."
            className="h-10 rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm outline-none focus:border-[#2F80ED] focus:ring-4 focus:ring-[#2F80ED]/10"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px]">
            <thead>
              <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD] text-left">
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Employee
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Contact
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Department
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Designation
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Joining Date
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    No employees found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-[#E8EEF2] last:border-0"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#102A43]">
                        {employee.name}
                      </p>

                      <p className="mt-1 text-xs text-[#71899A]">
                        #{employee.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-[#526B7A]">
                        {employee.email}
                      </p>

                      <p className="mt-1 text-xs text-[#71899A]">
                        {employee.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {employee.department}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {employee.designation}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {employee.joiningDate || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          employee.status === "active"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openEditModal(employee)
                          }
                          className="rounded-lg border border-[#D8E4EC] px-3 py-2 text-xs font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStatus(employee)
                          }
                          className="rounded-lg border border-[#D8E4EC] px-3 py-2 text-xs font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                        >
                          {employee.status === "active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(employee.id)
                          }
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-[#102A43]">
                  {editingId ? "Edit Employee" : "Add Employee"}
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Enter employee information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-xl text-[#71899A] hover:text-[#102A43]"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="Department"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  placeholder="Designation"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="joiningDate"
                  type="date"
                  value={form.joiningDate}
                  onChange={handleChange}
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
              />

              <div className="flex justify-end gap-3 border-t border-[#E8EEF2] pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-[#D8E4EC] px-5 py-2.5 text-sm font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D2F49]"
                >
                  {editingId ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Employees