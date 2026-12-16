import { useEffect, useState } from "react"

import {
  createInvoice,
  deleteInvoice,
  getInvoices,
  updateInvoice,
  type Invoice,
} from "../services/billingService"

type FormData = {
  customerId: string
  rentalId: string
  invoiceDate: string
  dueDate: string
  subtotal: string
  tax: string
  notes: string
}

const emptyForm: FormData = {
  customerId: "",
  rentalId: "",
  invoiceDate: "",
  dueDate: "",
  subtotal: "",
  tax: "",
  notes: "",
}

function Billing() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)
  const [loading, setLoading] = useState(true)

  async function loadInvoices() {
    try {
      setLoading(true)
      const data = await getInvoices()
      setInvoices(data)
    } catch (error) {
      console.error(error)
      alert("Failed to load invoices")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadInvoices()
  }, [])

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEditModal(invoice: Invoice) {
    setEditingId(invoice.id)

    setForm({
      customerId: String(invoice.customerId),
      rentalId: String(invoice.rentalId),
      invoiceDate: invoice.invoiceDate,
      dueDate: invoice.dueDate,
      subtotal: String(invoice.subtotal),
      tax: String(invoice.tax),
      notes: invoice.notes || "",
    })

    setShowModal(true)
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      const data = {
        customerId: Number(form.customerId),
        rentalId: Number(form.rentalId),
        invoiceDate: form.invoiceDate,
        dueDate: form.dueDate,
        subtotal: Number(form.subtotal),
        tax: Number(form.tax),
        notes: form.notes,
      }

      if (editingId) {
        await updateInvoice(editingId, data)
      } else {
        await createInvoice(data)
      }

      setShowModal(false)
      setEditingId(null)
      setForm(emptyForm)

      await loadInvoices()
    } catch (error) {
      console.error(error)
      alert("Failed to save invoice")
    }
  }

  async function handleMarkPaid(invoice: Invoice) {
    try {
      await updateInvoice(invoice.id, {
        paidAmount: invoice.totalAmount,
        balanceAmount: 0,
        status: "paid",
      })

      await loadInvoices()
    } catch (error) {
      console.error(error)
      alert("Failed to update invoice")
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this invoice?")) {
      return
    }

    try {
      await deleteInvoice(id)
      await loadInvoices()
    } catch (error) {
      console.error(error)
      alert("Failed to delete invoice")
    }
  }

  const filteredInvoices = invoices.filter((invoice) => {
    const text = search.toLowerCase()

    return (
      String(invoice.id).includes(text) ||
      String(invoice.customerId).includes(text) ||
      String(invoice.rentalId).includes(text) ||
      invoice.status.toLowerCase().includes(text)
    )
  })

  const totalBilled = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.totalAmount),
    0,
  )

  const totalPaid = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.paidAmount),
    0,
  )

  const totalOutstanding = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.balanceAmount),
    0,
  )

  const paidCount = invoices.filter(
    (invoice) => invoice.status === "paid",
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
            Invoices & Billing
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Create invoices and track customer billing.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D2F49]"
        >
          + Create Invoice
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Total Invoices
          </p>
          <p className="mt-2 text-3xl font-bold text-[#102A43]">
            {invoices.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Total Billed
          </p>
          <p className="mt-2 text-2xl font-bold text-[#2F80ED]">
            {formatAmount(totalBilled)}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Paid
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {formatAmount(totalPaid)}
          </p>
          <p className="mt-1 text-xs text-[#71899A]">
            {paidCount} paid invoices
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71899A]">
            Outstanding
          </p>
          <p className="mt-2 text-2xl font-bold text-orange-600">
            {formatAmount(totalOutstanding)}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E8EEF2] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-bold text-[#102A43]">
              Invoice Directory
            </h2>

            <p className="mt-1 text-xs text-[#71899A]">
              {filteredInvoices.length} invoices found
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search invoices..."
            className="h-10 rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm outline-none focus:border-[#2F80ED]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px]">
            <thead>
              <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD] text-left">
                {[
                  "Invoice",
                  "Customer",
                  "Rental",
                  "Dates",
                  "Amount",
                  "Balance",
                  "Status",
                  "Actions",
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
                    Loading invoices...
                  </td>
                </tr>
              ) : filteredInvoices.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    No invoices found.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-b border-[#E8EEF2] last:border-0"
                  >
                    <td className="px-5 py-4 font-semibold text-[#102A43]">
                      INV-{String(invoice.id).padStart(4, "0")}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      #{invoice.customerId}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      #{invoice.rentalId}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-[#526B7A]">
                        {invoice.invoiceDate}
                      </p>
                      <p className="mt-1 text-xs text-[#71899A]">
                        Due: {invoice.dueDate}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#102A43]">
                      {formatAmount(invoice.totalAmount)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-orange-600">
                      {formatAmount(invoice.balanceAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          invoice.status === "paid"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(invoice)}
                          className="rounded-lg border border-[#D8E4EC] px-3 py-2 text-xs font-semibold text-[#526B7A] hover:bg-[#F3F8FC]"
                        >
                          Edit
                        </button>

                        {invoice.status !== "paid" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleMarkPaid(invoice)
                            }
                            className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700"
                          >
                            Mark Paid
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(invoice.id)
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
                  {editingId
                    ? "Edit Invoice"
                    : "Create Invoice"}
                </h2>
                <p className="mt-1 text-xs text-[#71899A]">
                  Enter billing information below.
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
                  name="customerId"
                  type="number"
                  value={form.customerId}
                  onChange={handleChange}
                  placeholder="Customer ID"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="rentalId"
                  type="number"
                  value={form.rentalId}
                  onChange={handleChange}
                  placeholder="Rental ID"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="invoiceDate"
                  type="date"
                  value={form.invoiceDate}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="dueDate"
                  type="date"
                  value={form.dueDate}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="subtotal"
                  type="number"
                  min="0"
                  value={form.subtotal}
                  onChange={handleChange}
                  placeholder="Subtotal"
                  required
                  className="h-11 rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />

                <input
                  name="tax"
                  type="number"
                  min="0"
                  value={form.tax}
                  onChange={handleChange}
                  placeholder="Tax amount"
                  required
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
                  {editingId
                    ? "Save Changes"
                    : "Create Invoice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Billing