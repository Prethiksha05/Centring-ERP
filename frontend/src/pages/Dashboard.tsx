import { useNavigate } from "react-router-dom"

const rentalData = [
  { month: "Jan", value: 48 },
  { month: "Feb", value: 62 },
  { month: "Mar", value: 55 },
  { month: "Apr", value: 74 },
  { month: "May", value: 68 },
  { month: "Jun", value: 86 },
]

const recentOrders = [
  {
    id: "REN-1048",
    customer: "Chennai Construction",
    date: "06 Oct 2026",
    status: "Active",
  },
  {
    id: "REN-1047",
    customer: "BuildPro Projects",
    date: "06 Oct 2026",
    status: "Returning",
  },
  {
    id: "REN-1046",
    customer: "Metro Structures",
    date: "05 Oct 2026",
    status: "Active",
  },
  {
    id: "REN-1045",
    customer: "Prime Civil Works",
    date: "04 Oct 2026",
    status: "Completed",
  },
]

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F80ED]">
            Overview
          </p>

          <h1 className="mt-1 text-2xl font-bold text-[#102A43]">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Monitor your rental operations and business performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/rentals")}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0E304B]"
        >
          + New Rental
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm font-medium text-[#71899A]">
            Active Rentals
          </p>

          <div className="mt-3 flex items-end justify-between">
            <p className="text-3xl font-bold text-[#102A43]">
              248
            </p>

            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
              +12.4%
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm font-medium text-[#71899A]">
            Available Materials
          </p>

          <div className="mt-3 flex items-end justify-between">
            <p className="text-3xl font-bold text-[#102A43]">
              1,284
            </p>

            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
              +8.2%
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm font-medium text-[#71899A]">
            Returns Due
          </p>

          <div className="mt-3 flex items-end justify-between">
            <p className="text-3xl font-bold text-[#102A43]">
              32
            </p>

            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">
              Today
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm font-medium text-[#71899A]">
            Monthly Billing
          </p>

          <div className="mt-3 flex items-end justify-between">
            <p className="text-3xl font-bold text-[#102A43]">
              ₹24.8L
            </p>

            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
              +14.6%
            </span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Rental Activity */}
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#102A43]">
                Rental Activity
              </h2>

              <p className="mt-1 text-xs text-[#71899A]">
                Rental orders over the last six months
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/rentals")}
              className="text-sm font-semibold text-[#2F80ED] hover:underline"
            >
              View Rentals
            </button>
          </div>

          <div className="mt-8 flex h-64 items-end justify-between gap-4">
            {rentalData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <div className="flex h-full w-full items-end justify-center">
                  <div
                    className="w-full max-w-14 rounded-t-lg bg-[#2F80ED] transition hover:bg-[#123B5D]"
                    style={{
                      height: `${item.value * 2.3}px`,
                    }}
                    title={`${item.value} rental orders`}
                  />
                </div>

                <p className="mt-3 text-xs font-medium text-[#71899A]">
                  {item.month}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Status */}
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#102A43]">
                Inventory Status
              </h2>

              <p className="mt-1 text-xs text-[#71899A]">
                Current material availability
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/inventory")}
              className="text-sm font-semibold text-[#2F80ED] hover:underline"
            >
              View
            </button>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[#526B7A]">
                  Available
                </span>

                <span className="text-sm font-semibold text-[#102A43]">
                  68%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#E8EEF2]">
                <div
                  className="h-full rounded-full bg-[#2F80ED]"
                  style={{ width: "68%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[#526B7A]">
                  On Rental
                </span>

                <span className="text-sm font-semibold text-[#102A43]">
                  22%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#E8EEF2]">
                <div
                  className="h-full rounded-full bg-[#123B5D]"
                  style={{ width: "22%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[#526B7A]">
                  Maintenance
                </span>

                <span className="text-sm font-semibold text-[#102A43]">
                  10%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#E8EEF2]">
                <div
                  className="h-full rounded-full bg-[#F59E0B]"
                  style={{ width: "10%" }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E8EEF2] pt-5">
            <p className="text-xs text-[#71899A]">
              Total Materials
            </p>

            <p className="mt-1 text-2xl font-bold text-[#102A43]">
              4,820
            </p>
          </div>
        </div>
      </div>

      {/* Recent Rental Orders */}
      <div className="mt-6 rounded-xl border border-[#D8E4EC] bg-white">
        <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
          <div>
            <h2 className="text-base font-bold text-[#102A43]">
              Recent Rental Orders
            </h2>

            <p className="mt-1 text-xs text-[#71899A]">
              Latest rental activity
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/rentals")}
            className="text-sm font-semibold text-[#2F80ED] hover:underline"
          >
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD]">
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Rental ID
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Customer
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Status
                </th>

                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-[#71899A]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#E8EEF2] last:border-0 hover:bg-[#F8FBFD]"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-[#102A43]">
                    {order.id}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#526B7A]">
                    {order.customer}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#71899A]">
                    {order.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={[
                        "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
                        order.status === "Active"
                          ? "bg-green-50 text-green-600"
                          : order.status === "Returning"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-slate-600",
                      ].join(" ")}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => navigate("/rentals")}
                      className="text-sm font-semibold text-[#2F80ED] hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 rounded-xl border border-[#D8E4EC] bg-white p-6">
        <div>
          <h2 className="text-base font-bold text-[#102A43]">
            Quick Actions
          </h2>

          <p className="mt-1 text-xs text-[#71899A]">
            Quickly access common operations
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <button
            type="button"
            onClick={() => navigate("/rentals")}
            className="rounded-lg border border-[#D8E4EC] px-4 py-4 text-left transition hover:border-[#2F80ED] hover:bg-[#F3F8FC]"
          >
            <p className="text-sm font-bold text-[#102A43]">
              Create Rental Order
            </p>

            <p className="mt-1 text-xs text-[#71899A]">
              Start a new rental
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="rounded-lg border border-[#D8E4EC] px-4 py-4 text-left transition hover:border-[#2F80ED] hover:bg-[#F3F8FC]"
          >
            <p className="text-sm font-bold text-[#102A43]">
              Add Customer
            </p>

            <p className="mt-1 text-xs text-[#71899A]">
              Register a new customer
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/inventory")}
            className="rounded-lg border border-[#D8E4EC] px-4 py-4 text-left transition hover:border-[#2F80ED] hover:bg-[#F3F8FC]"
          >
            <p className="text-sm font-bold text-[#102A43]">
              Add Inventory
            </p>

            <p className="mt-1 text-xs text-[#71899A]">
              Add construction materials
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/billing")}
            className="rounded-lg border border-[#D8E4EC] px-4 py-4 text-left transition hover:border-[#2F80ED] hover:bg-[#F3F8FC]"
          >
            <p className="text-sm font-bold text-[#102A43]">
              Create Invoice
            </p>

            <p className="mt-1 text-xs text-[#71899A]">
              Generate customer billing
            </p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard