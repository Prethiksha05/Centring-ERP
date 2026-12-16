import { useEffect, useMemo, useState } from "react"

type Invoice = {
  id: number
  customerId: number
  rentalId: number
  invoiceDate: string
  dueDate: string
  subtotal: number
  tax: number
  totalAmount: number
  paidAmount: number
  balanceAmount: number
  status: string
}

type Payment = {
  id: number
  invoiceId: number
  customerId: number
  paymentDate: string
  amount: number
  paymentMethod: string
  referenceNumber?: string
  notes?: string
  status: string
}

type Expense = {
  id: number
  category: string
  description: string
  amount: number
  expenseDate: string
  paymentMethod: string
  status: string
  notes?: string
}

function FinancialReports() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  async function loadFinancialData() {
    try {
      setLoading(true)

      const [
        invoicesResponse,
        paymentsResponse,
        expensesResponse,
      ] = await Promise.all([
        fetch("http://localhost:3000/billing/invoices"),
        fetch("http://localhost:3000/payments"),
        fetch("http://localhost:3000/expenses"),
      ])

      if (
        !invoicesResponse.ok ||
        !paymentsResponse.ok ||
        !expensesResponse.ok
      ) {
        throw new Error("Failed to load financial data")
      }

      const invoicesData = await invoicesResponse.json()
      const paymentsData = await paymentsResponse.json()
      const expensesData = await expensesResponse.json()

      setInvoices(invoicesData)
      setPayments(paymentsData)
      setExpenses(expensesData)
    } catch (error) {
      console.error("Financial report error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFinancialData()
  }, [])

  const totalRevenue = useMemo(() => {
    return invoices.reduce(
      (total, invoice) =>
        total + Number(invoice.totalAmount || 0),
      0,
    )
  }, [invoices])

  const totalPayments = useMemo(() => {
    return payments.reduce(
      (total, payment) =>
        total + Number(payment.amount || 0),
      0,
    )
  }, [payments])

  const totalExpenses = useMemo(() => {
    return expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0,
    )
  }, [expenses])

  const outstandingAmount = useMemo(() => {
    return invoices.reduce(
      (total, invoice) =>
        total + Number(invoice.balanceAmount || 0),
      0,
    )
  }, [invoices])

  const netCash = totalPayments - totalExpenses

  const paidInvoices = invoices.filter(
    (invoice) => invoice.status === "paid",
  ).length

  const pendingInvoices = invoices.filter(
    (invoice) =>
      invoice.status === "unpaid" ||
      invoice.status === "partially_paid",
  ).length

  const recentActivity = useMemo(() => {
    const paymentActivity = payments.map((payment) => ({
      id: `payment-${payment.id}`,
      type: "Payment",
      description: `Payment received through ${payment.paymentMethod}`,
      amount: Number(payment.amount || 0),
      date: payment.paymentDate,
    }))

    const expenseActivity = expenses.map((expense) => ({
      id: `expense-${expense.id}`,
      type: "Expense",
      description: expense.description,
      amount: Number(expense.amount || 0),
      date: expense.expenseDate,
    }))

    return [...paymentActivity, ...expenseActivity]
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime(),
      )
      .slice(0, 8)
  }, [payments, expenses])

  function formatCurrency(value: number) {
    return `₹${value.toLocaleString("en-IN")}`
  }

  return (
    <div className="p-6 lg:p-8">

      {/* Header */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
            FINANCE
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Financial Reports
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Monitor revenue, payments, expenses and outstanding balances.
          </p>
        </div>

        <button
          type="button"
          onClick={loadFinancialData}
          className="rounded-lg border border-[#D8E4EC] bg-white px-5 py-3 text-sm font-semibold text-[#526B7A] transition hover:bg-[#F3F8FC]"
        >
          Refresh Reports
        </button>

      </div>

      {/* Loading */}

      {loading ? (
        <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white p-10 text-center">
          <p className="text-sm text-[#71899A]">
            Loading financial reports...
          </p>
        </div>
      ) : (
        <>
          {/* Main Summary */}

          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
              <p className="text-sm text-[#71899A]">
                Total Revenue
              </p>

              <p className="mt-2 text-2xl font-bold text-[#102A43]">
                {formatCurrency(totalRevenue)}
              </p>

              <p className="mt-2 text-xs text-[#71899A]">
                From all invoices
              </p>
            </div>

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
              <p className="text-sm text-[#71899A]">
                Payments Received
              </p>

              <p className="mt-2 text-2xl font-bold text-emerald-600">
                {formatCurrency(totalPayments)}
              </p>

              <p className="mt-2 text-xs text-[#71899A]">
                Collected from customers
              </p>
            </div>

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
              <p className="text-sm text-[#71899A]">
                Total Expenses
              </p>

              <p className="mt-2 text-2xl font-bold text-red-600">
                {formatCurrency(totalExpenses)}
              </p>

              <p className="mt-2 text-xs text-[#71899A]">
                Recorded business expenses
              </p>
            </div>

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
              <p className="text-sm text-[#71899A]">
                Outstanding
              </p>

              <p className="mt-2 text-2xl font-bold text-amber-600">
                {formatCurrency(outstandingAmount)}
              </p>

              <p className="mt-2 text-xs text-[#71899A]">
                Customer receivables
              </p>
            </div>

          </div>

          {/* Net Cash */}

          <div className="mt-5 rounded-xl border border-[#D8E4EC] bg-white p-6">

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

              <div>
                <p className="text-sm font-semibold text-[#526B7A]">
                  Net Cash Position
                </p>

                <p
                  className={`mt-2 text-3xl font-bold ${
                    netCash >= 0
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {formatCurrency(netCash)}
                </p>

                <p className="mt-1 text-xs text-[#71899A]">
                  Payments received minus recorded expenses
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">

                <div>
                  <p className="text-xs text-[#71899A]">
                    Paid Invoices
                  </p>

                  <p className="mt-1 text-xl font-bold text-[#102A43]">
                    {paidInvoices}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#71899A]">
                    Pending Invoices
                  </p>

                  <p className="mt-1 text-xl font-bold text-[#102A43]">
                    {pendingInvoices}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Financial Overview */}

          <div className="mt-7 grid gap-5 lg:grid-cols-2">

            {/* Revenue vs Expenses */}

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-6">

              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  Financial Overview
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Comparison of incoming and outgoing amounts.
                </p>
              </div>

              <div className="mt-6 space-y-5">

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm font-medium text-[#526B7A]">
                      Revenue
                    </span>

                    <span className="text-sm font-bold text-[#102A43]">
                      {formatCurrency(totalRevenue)}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-[#EAF0F4]">
                    <div
                      className="h-full rounded-full bg-[#2F80ED]"
                      style={{
                        width:
                          totalRevenue > 0
                            ? "100%"
                            : "0%",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm font-medium text-[#526B7A]">
                      Payments
                    </span>

                    <span className="text-sm font-bold text-[#102A43]">
                      {formatCurrency(totalPayments)}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-[#EAF0F4]">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{
                        width:
                          totalRevenue > 0
                            ? `${Math.min(
                                (totalPayments /
                                  totalRevenue) *
                                  100,
                                100,
                              )}%`
                            : "0%",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm font-medium text-[#526B7A]">
                      Expenses
                    </span>

                    <span className="text-sm font-bold text-[#102A43]">
                      {formatCurrency(totalExpenses)}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-[#EAF0F4]">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{
                        width:
                          totalRevenue > 0
                            ? `${Math.min(
                                (totalExpenses /
                                  totalRevenue) *
                                  100,
                                100,
                              )}%`
                            : "0%",
                      }}
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* Invoice Status */}

            <div className="rounded-xl border border-[#D8E4EC] bg-white p-6">

              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  Invoice Status
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Current billing position.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">

                <div className="rounded-lg bg-emerald-50 p-4 text-center">
                  <p className="text-2xl font-bold text-emerald-700">
                    {paidInvoices}
                  </p>

                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    Paid
                  </p>
                </div>

                <div className="rounded-lg bg-amber-50 p-4 text-center">
                  <p className="text-2xl font-bold text-amber-700">
                    {pendingInvoices}
                  </p>

                  <p className="mt-1 text-xs font-medium text-amber-700">
                    Pending
                  </p>
                </div>

                <div className="rounded-lg bg-blue-50 p-4 text-center">
                  <p className="text-2xl font-bold text-blue-700">
                    {invoices.length}
                  </p>

                  <p className="mt-1 text-xs font-medium text-blue-700">
                    Total
                  </p>
                </div>

              </div>

              <div className="mt-6 border-t border-[#E8EEF2] pt-5">

                <div className="flex justify-between text-sm">
                  <span className="text-[#71899A]">
                    Invoice Value
                  </span>

                  <span className="font-semibold text-[#102A43]">
                    {formatCurrency(totalRevenue)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-[#71899A]">
                    Collected
                  </span>

                  <span className="font-semibold text-emerald-600">
                    {formatCurrency(totalPayments)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-[#71899A]">
                    Balance
                  </span>

                  <span className="font-semibold text-amber-600">
                    {formatCurrency(outstandingAmount)}
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* Recent Financial Activity */}

          <div className="mt-7 rounded-xl border border-[#D8E4EC] bg-white">

            <div className="border-b border-[#E5EDF2] px-6 py-5">

              <h2 className="text-lg font-bold text-[#102A43]">
                Recent Financial Activity
              </h2>

              <p className="mt-1 text-xs text-[#71899A]">
                Latest payments and expenses.
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[700px]">

                <thead>
                  <tr className="border-b border-[#E5EDF2] bg-[#F8FBFD] text-left">

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                      Type
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                      Description
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#71899A]">
                      Date
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {recentActivity.map((activity) => (
                    <tr
                      key={activity.id}
                      className="border-b border-[#EEF3F6] last:border-0"
                    >

                      <td className="px-6 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            activity.type === "Payment"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {activity.type}
                        </span>

                      </td>

                      <td className="px-6 py-4 text-sm text-[#526B7A]">
                        {activity.description}
                      </td>

                      <td
                        className={`px-6 py-4 text-sm font-bold ${
                          activity.type === "Payment"
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}
                      >
                        {activity.type === "Payment"
                          ? "+"
                          : "-"}
                        {formatCurrency(activity.amount)}
                      </td>

                      <td className="px-6 py-4 text-sm text-[#71899A]">
                        {activity.date}
                      </td>

                    </tr>
                  ))}

                  {recentActivity.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-10 text-center text-sm text-[#71899A]"
                      >
                        No financial activity available.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </>
      )}

    </div>
  )
}

export default FinancialReports