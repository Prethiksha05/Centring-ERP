import { useEffect, useState } from "react"
import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense,
  type Expense,
} from "../services/expenseService"

function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)

  const [form, setForm] = useState({
    category: "",
    description: "",
    amount: "",
    expenseDate: "",
    paymentMethod: "cash",
    notes: "",
  })

  async function loadExpenses() {
    try {
      const data = await getExpenses()
      setExpenses(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadExpenses()
  }, [])

  function openAddModal() {
    setEditingExpense(null)

    setForm({
      category: "",
      description: "",
      amount: "",
      expenseDate: "",
      paymentMethod: "cash",
      notes: "",
    })

    setShowModal(true)
  }

  function openEditModal(expense: Expense) {
    setEditingExpense(expense)

    setForm({
      category: expense.category,
      description: expense.description,
      amount: String(expense.amount),
      expenseDate: expense.expenseDate,
      paymentMethod: expense.paymentMethod,
      notes: expense.notes || "",
    })

    setShowModal(true)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (
      !form.category ||
      !form.description ||
      !form.amount ||
      !form.expenseDate
    ) {
      alert("Please fill all required fields.")
      return
    }

    try {
      const data = {
        category: form.category,
        description: form.description,
        amount: Number(form.amount),
        expenseDate: form.expenseDate,
        paymentMethod: form.paymentMethod,
        notes: form.notes,
      }

      if (editingExpense) {
        await updateExpense(editingExpense.id, data)
      } else {
        await createExpense(data)
      }

      setShowModal(false)
      await loadExpenses()
    } catch (error) {
      console.error(error)
      alert("Unable to save expense.")
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?",
    )

    if (!confirmed) {
      return
    }

    try {
      await deleteExpense(id)
      await loadExpenses()
    } catch (error) {
      console.error(error)
      alert("Unable to delete expense.")
    }
  }

  const filteredExpenses = expenses.filter((expense) => {
    const text = search.toLowerCase()

    return (
      expense.category.toLowerCase().includes(text) ||
      expense.description.toLowerCase().includes(text) ||
      expense.paymentMethod.toLowerCase().includes(text)
    )
  })

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  )

  const paidExpenses = expenses
    .filter((expense) => expense.status === "paid")
    .reduce(
      (total, expense) => total + Number(expense.amount),
      0,
    )

  return (
    <div className="p-6 lg:p-8">

      {/* Header */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
            FINANCE
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Expenses
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Track and manage business expenses.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0E304B]"
        >
          + Add Expense
        </button>
      </div>

      {/* Summary Cards */}

      <div className="mt-7 grid gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Total Expenses
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            ₹{totalExpenses.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Paid Expenses
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            ₹{paidExpenses.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Expense Records
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            {expenses.length}
          </p>
        </div>

      </div>

      {/* Search */}

      <div className="mt-7 rounded-xl border border-[#D8E4EC] bg-white p-4">
        <input
          type="text"
          placeholder="Search expenses..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-11 w-full rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm text-[#102A43] outline-none focus:border-[#2F80ED]"
        />
      </div>

      {/* Expenses Table */}

      <div className="mt-5 overflow-hidden rounded-xl border border-[#D8E4EC] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead>
              <tr className="border-b border-[#E5EDF2] bg-[#F8FBFD] text-left">

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Category
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Description
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Amount
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Date
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Payment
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

              {filteredExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="border-b border-[#EEF3F6] last:border-0 hover:bg-[#FAFCFD]"
                >

                  <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                    {expense.category}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#526B7A]">
                    {expense.description}
                  </td>

                  <td className="px-5 py-4 text-sm font-bold text-[#102A43]">
                    ₹{Number(expense.amount).toLocaleString("en-IN")}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#526B7A]">
                    {expense.expenseDate}
                  </td>

                  <td className="px-5 py-4 text-sm capitalize text-[#526B7A]">
                    {expense.paymentMethod}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {expense.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">

                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={() => openEditModal(expense)}
                        className="rounded-md border border-[#D8E4EC] px-3 py-1.5 text-xs font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(expense.id)}
                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

              {filteredExpenses.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-[#71899A]"
                  >
                    No expenses found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add / Edit Expense Modal */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4">

          <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="flex shrink-0 items-center justify-between border-b border-[#E5EDF2] px-6 py-5">

              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  {editingExpense
                    ? "Edit Expense"
                    : "Add Expense"}
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Enter expense details below.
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

            {/* Scrollable Form */}

            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-4 overflow-y-auto p-6"
            >

              {/* Category */}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                  Category *
                </label>

                <input
                  value={form.category}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      category: event.target.value,
                    })
                  }
                  placeholder="e.g. Equipment"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              {/* Description */}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                  Description *
                </label>

                <input
                  value={form.description}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      description: event.target.value,
                    })
                  }
                  placeholder="Expense description"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              {/* Amount + Date */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                    Amount *
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={form.amount}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        amount: event.target.value,
                      })
                    }
                    placeholder="0"
                    className="h-11 w-full rounded-lg border border-[#D8E4EC] px-3 text-sm outline-none focus:border-[#2F80ED]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                    Expense Date *
                  </label>

                  <input
                    type="date"
                    value={form.expenseDate}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        expenseDate: event.target.value,
                      })
                    }
                    className="h-11 w-full rounded-lg border border-[#D8E4EC] px-3 text-sm outline-none focus:border-[#2F80ED]"
                  />
                </div>

              </div>

              {/* Payment Method */}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                  Payment Method
                </label>

                <select
                  value={form.paymentMethod}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      paymentMethod: event.target.value,
                    })
                  }
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] bg-white px-3 text-sm outline-none focus:border-[#2F80ED]"
                >
                  <option value="cash">
                    Cash
                  </option>

                  <option value="upi">
                    UPI
                  </option>

                  <option value="bank_transfer">
                    Bank Transfer
                  </option>

                  <option value="card">
                    Card
                  </option>

                  <option value="cheque">
                    Cheque
                  </option>
                </select>
              </div>

              {/* Notes */}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#526B7A]">
                  Notes
                </label>

                <textarea
                  value={form.notes}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      notes: event.target.value,
                    })
                  }
                  rows={4}
                  placeholder="Additional notes"
                  className="w-full rounded-lg border border-[#D8E4EC] px-3 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              {/* Buttons */}

              <div className="flex justify-end gap-3 border-t border-[#E5EDF2] pt-5">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-[#D8E4EC] px-5 py-2.5 text-sm font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0E304B]"
                >
                  {editingExpense
                    ? "Update Expense"
                    : "Save Expense"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  )
}

export default Expenses