import { useEffect, useState } from "react"
import {
  createRental,
  deleteRental,
  getRentals,
  updateRental,
  type Rental,
} from "../services/rentalService"

function Rentals() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [customerId, setCustomerId] = useState("")
  const [materialId, setMaterialId] = useState("")
  const [quantity, setQuantity] = useState("")
  const [rentalDate, setRentalDate] = useState("")
  const [expectedReturnDate, setExpectedReturnDate] = useState("")
  const [rentalAmount, setRentalAmount] = useState("")
  const [notes, setNotes] = useState("")

  const [showForm, setShowForm] = useState(false)

  async function loadRentals() {
    try {
      setLoading(true)
      const data = await getRentals()
      setRentals(data)
      setError("")
    } catch (error) {
      console.error(error)
      setError("Unable to load rentals.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRentals()
  }, [])

  async function handleCreateRental(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      await createRental({
        customerId: Number(customerId),
        materialId: Number(materialId),
        quantity: Number(quantity),
        rentalDate,
        expectedReturnDate,
        rentalAmount: Number(rentalAmount),
        notes,
      })

      setCustomerId("")
      setMaterialId("")
      setQuantity("")
      setRentalDate("")
      setExpectedReturnDate("")
      setRentalAmount("")
      setNotes("")
      setShowForm(false)

      await loadRentals()
    } catch (error) {
      console.error(error)
      setError("Unable to create rental.")
    }
  }

  async function handleCloseRental(id: number) {
    try {
      await updateRental(id, {
        status: "closed",
        actualReturnDate: new Date()
          .toISOString()
          .split("T")[0],
      })

      await loadRentals()
    } catch (error) {
      console.error(error)
      setError("Unable to close rental.")
    }
  }

  async function handleDeleteRental(id: number) {
    if (!window.confirm("Delete this rental?")) {
      return
    }

    try {
      await deleteRental(id)
      await loadRentals()
    } catch (error) {
      console.error(error)
      setError("Unable to delete rental.")
    }
  }

  return (
    <div className="p-6 lg:p-8">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F80ED]">
            Operations
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Rentals & Orders
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Manage customer rental orders and active rentals.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0E304B]"
        >
          + New Rental
        </button>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">Total Rentals</p>
          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            {rentals.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">Active Rentals</p>
          <p className="mt-2 text-2xl font-bold text-[#2F80ED]">
            {rentals.filter(
              (rental) => rental.status === "active",
            ).length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">Closed Rentals</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {rentals.filter(
              (rental) => rental.status === "closed",
            ).length}
          </p>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-[#D8E4EC] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="border-b border-[#D8E4EC] bg-[#F8FBFD]">
              <tr>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  ID
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Customer
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Material
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Quantity
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Rental Date
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Return Date
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Amount
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Status
                </th>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E8EEF2]">
              {loading ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    Loading rentals...
                  </td>
                </tr>
              ) : rentals.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    No rentals found.
                  </td>
                </tr>
              ) : (
                rentals.map((rental) => (
                  <tr
                    key={rental.id}
                    className="hover:bg-[#F8FBFD]"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                      #{rental.id}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      Customer #{rental.customerId}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      Material #{rental.materialId}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {rental.quantity}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {rental.rentalDate}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {rental.expectedReturnDate}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                      ₹{rental.rentalAmount}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          rental.status === "active"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {rental.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        {rental.status === "active" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleCloseRental(rental.id)
                            }
                            className="rounded-md bg-green-50 px-3 py-2 text-xs font-bold text-green-700 hover:bg-green-100"
                          >
                            Close
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteRental(rental.id)
                          }
                          className="rounded-md bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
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

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div className="my-4 w-full max-w-lg rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  New Rental
                </h2>
                <p className="mt-1 text-xs text-[#71899A]">
                  Create a new rental order.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-xl text-[#71899A] hover:text-[#102A43]"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleCreateRental}
              className="space-y-4 p-6"
            >
              <input
                type="number"
                placeholder="Customer ID"
                value={customerId}
                onChange={(event) =>
                  setCustomerId(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="number"
                placeholder="Material ID"
                value={materialId}
                onChange={(event) =>
                  setMaterialId(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={(event) =>
                  setQuantity(event.target.value)
                }
                required
                min="1"
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#526B7A]">
                  Rental Date
                </label>
                <input
                  type="date"
                  value={rentalDate}
                  onChange={(event) =>
                    setRentalDate(event.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#526B7A]">
                  Expected Return Date
                </label>
                <input
                  type="date"
                  value={expectedReturnDate}
                  onChange={(event) =>
                    setExpectedReturnDate(event.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <input
                type="number"
                placeholder="Rental Amount"
                value={rentalAmount}
                onChange={(event) =>
                  setRentalAmount(event.target.value)
                }
                required
                min="0"
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <textarea
                placeholder="Notes"
                value={notes}
                onChange={(event) =>
                  setNotes(event.target.value)
                }
                rows={3}
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-[#123B5D] px-4 py-3 text-sm font-bold text-white hover:bg-[#0E304B]"
              >
                Create Rental
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Rentals