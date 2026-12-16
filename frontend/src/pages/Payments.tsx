import { useEffect, useState } from "react"

import {
  createPayment,
  deletePayment,
  getPayments,
  type Payment,
} from "../services/paymentService"

type FormData = {
  invoiceId: string
  customerId: string
  paymentDate: string
  amount: string
  paymentMethod: string
  referenceNumber: string
  notes: string
}

const emptyForm: FormData = {
  invoiceId: "",
  customerId: "",
  paymentDate: "",
  amount: "",
  paymentMethod: "cash",
  referenceNumber: "",
  notes: "",
}

function Payments() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [loading, setLoading] = useState(true)

  async function loadPayments() {
    try {
      setLoading(true)

      const data = await getPayments()

      setPayments(data)
    } catch (error) {
      console.error(error)
      alert("Failed to load payments")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPayments()
  }, [])

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function openModal() {
    setForm(emptyForm)
    setShowModal(true)
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      await createPayment({
        invoiceId: Number(form.invoiceId),
        customerId: Number(form.customerId),
        paymentDate: form.paymentDate,
        amount: Number(form.amount),
        paymentMethod: form.paymentMethod,
        referenceNumber: form.referenceNumber,
        notes: form.notes,
      })

      setShowModal(false)
      setForm(emptyForm)

      await loadPayments()
    } catch (error) {
      console.error(error)

      alert(
        error instanceof Error
          ? error.message
          : "Failed to create payment",
      )
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this payment?")) {
      return
    }

    try {
      await deletePayment(id)

      await loadPayments()
    } catch (error) {
      console.error(error)
      alert("Failed to delete payment")
    }
  }

  const filteredPayments = payments.filter((payment) => {
    const text = search.toLowerCase()

    return (
      String(payment.id).includes(text) ||
      String(payment.invoiceId).includes(text) ||
      String(payment.customerId).includes(text) ||
      payment.paymentMethod
        .toLowerCase()
        .includes(text) ||
      payment.status.toLowerCase().includes(text)
    )
  })

  const totalReceived = payments.reduce(
    (sum, payment) => sum + Number(payment.amount),
    0,
  )

  const completedCount = payments.filter(
    (payment) => payment.status === "completed",
  ).length

  function formatAmount(amount: number) {
    return `₹${Number(amount).toLocaleString("en-IN")}`
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F80ED]">
            Finance
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#102A43]">
            Payments
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Record and manage customer payments.
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D2F49]"
        >
          + Record Payment
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Total Payments
          </p>

          <p className="mt-2 text-3xl font-bold text-[#102A43]">
            {payments.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Total Received
          </p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {formatAmount(totalReceived)}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Completed
          </p>

          <p className="mt-2 text-3xl font-bold text-[#2F80ED]">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E8EEF2] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-bold text-[#102A43]">
              Payment History
            </h2>

            <p className="mt-1 text-xs text-[#71899A]">
              {filteredPayments.length} payments found
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search payments..."
            className="h-10 rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm outline-none focus:border-[#2F80ED]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px]">
            <thead>
              <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD] text-left">
                {[
                  "Payment",
                  "Invoice",
                  "Customer",
                  "Date",
                  "Amount",
                  "Method",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    Loading payments...
                  </td>
                </tr>
              ) : filteredPayments.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    No payments found.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-b border-[#E8EEF2] last:border-0"
                  >
                    <td className="px-5 py-4 font-semibold text-[#102A43]">
                      PAY-
                      {String(payment.id).padStart(4, "0")}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      INV-
                      {String(payment.invoiceId).padStart(
                        4,
                        "0",
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      #{payment.customerId}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {payment.paymentDate}
                    </td>

                    <td className="px-5 py-4 font-semibold text-green-600">
                      {formatAmount(payment.amount)}
                    </td>

                    <td className="px-5 py-4 text-sm capitalize text-[#526B7A]">
                      {payment.paymentMethod}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(payment.id)
                        }
                        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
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
                  Record Payment
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Enter payment information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-xl text-[#71899A]"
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
                  name="invoiceId"
                  type="number"
                  min="1"
                  value={form.invoiceId}
                  onChange={handleChange}
                  placeholder="Invoice ID"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="customerId"
                  type="number"
                  min="1"
                  value={form.customerId}
                  onChange={handleChange}
                  placeholder="Customer ID"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="paymentDate"
                  type="date"
                  value={form.paymentDate}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="amount"
                  type="number"
                  min="1"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder="Payment amount"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <select
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={handleChange}
                  className="h-11 rounded-lg border border-[#D8E4EC] bg-white px-4 text-sm outline-none focus:border-[#2F80ED]"
                >
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                  <option value="bank_transfer">
                    Bank Transfer
                  </option>
                  <option value="card">Card</option>
                  <option value="cheque">Cheque</option>
                </select>

                <input
                  name="referenceNumber"
                  value={form.referenceNumber}
                  onChange={handleChange}
                  placeholder="Reference number"
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Notes"
                rows={3}
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <div className="flex justify-end gap-3 border-t border-[#E8EEF2] pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-[#D8E4EC] px-5 py-2.5 text-sm font-semibold text-[#526B7A]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0D2F49]"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payments