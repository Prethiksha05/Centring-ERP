import { useEffect, useState, type FormEvent } from "react"
import {
  createPurchase,
  createSupplier,
  deletePurchase,
  getPurchases,
  getSuppliers,
  updatePurchase,
  type Purchase,
  type Supplier,
} from "../services/procurementService"

function Procurement() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [showSupplierForm, setShowSupplierForm] = useState(false)
  const [showPurchaseForm, setShowPurchaseForm] = useState(false)

  const [supplierName, setSupplierName] = useState("")
  const [supplierEmail, setSupplierEmail] = useState("")
  const [supplierPhone, setSupplierPhone] = useState("")
  const [supplierCompany, setSupplierCompany] = useState("")
  const [supplierAddress, setSupplierAddress] = useState("")

  const [supplierId, setSupplierId] = useState("")
  const [materialId, setMaterialId] = useState("")
  const [quantity, setQuantity] = useState("")
  const [totalAmount, setTotalAmount] = useState("")
  const [purchaseDate, setPurchaseDate] = useState("")
  const [notes, setNotes] = useState("")

  async function loadData() {
    try {
      setLoading(true)

      const [supplierData, purchaseData] = await Promise.all([
        getSuppliers(),
        getPurchases(),
      ])

      setSuppliers(supplierData)
      setPurchases(purchaseData)
      setError("")
    } catch (error) {
      console.error(error)
      setError("Unable to load procurement data.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleCreateSupplier(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      await createSupplier({
        name: supplierName,
        email: supplierEmail,
        phone: supplierPhone,
        company: supplierCompany,
        address: supplierAddress,
      })

      setSupplierName("")
      setSupplierEmail("")
      setSupplierPhone("")
      setSupplierCompany("")
      setSupplierAddress("")
      setShowSupplierForm(false)

      await loadData()
    } catch (error) {
      console.error(error)
      setError("Unable to create supplier.")
    }
  }

  async function handleCreatePurchase(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    try {
      await createPurchase({
        supplierId: Number(supplierId),
        materialId: Number(materialId),
        quantity: Number(quantity),
        totalAmount: Number(totalAmount),
        purchaseDate,
        notes,
      })

      setSupplierId("")
      setMaterialId("")
      setQuantity("")
      setTotalAmount("")
      setPurchaseDate("")
      setNotes("")
      setShowPurchaseForm(false)

      await loadData()
    } catch (error) {
      console.error(error)
      setError("Unable to create purchase.")
    }
  }

  async function handleReceivePurchase(id: number) {
    try {
      await updatePurchase(id, {
        status: "received",
      })

      await loadData()
    } catch (error) {
      console.error(error)
      setError("Unable to update purchase.")
    }
  }

  async function handleDeletePurchase(id: number) {
    if (!window.confirm("Delete this purchase?")) {
      return
    }

    try {
      await deletePurchase(id)
      await loadData()
    } catch (error) {
      console.error(error)
      setError("Unable to delete purchase.")
    }
  }

  const pendingPurchases = purchases.filter(
    (purchase) => purchase.status === "pending",
  ).length

  const receivedPurchases = purchases.filter(
    (purchase) => purchase.status === "received",
  ).length

  const totalPurchaseValue = purchases.reduce(
    (total, purchase) =>
      total + Number(purchase.totalAmount || 0),
    0,
  )

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F80ED]">
            Management
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Purchases & Suppliers
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Manage suppliers, purchase orders and goods received.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setShowSupplierForm(true)}
            className="rounded-lg border border-[#D8E4EC] bg-white px-5 py-3 text-sm font-bold text-[#123B5D] hover:bg-[#F3F8FC]"
          >
            + Supplier
          </button>

          <button
            type="button"
            onClick={() => setShowPurchaseForm(true)}
            className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0E304B]"
          >
            + New Purchase
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Summary */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Suppliers
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            {suppliers.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Total Purchases
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            {purchases.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Pending
          </p>

          <p className="mt-2 text-2xl font-bold text-amber-600">
            {pendingPurchases}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Purchase Value
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            ₹{totalPurchaseValue}
          </p>
        </div>
      </div>

      {/* Suppliers */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Suppliers
            </h2>

            <p className="text-sm text-[#71899A]">
              Registered suppliers
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D8E4EC] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="border-b border-[#D8E4EC] bg-[#F8FBFD]">
                <tr>
                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    ID
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Supplier
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Company
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Email
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Phone
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8EEF2]">
                {suppliers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-8 text-center text-sm text-[#71899A]"
                    >
                      No suppliers found.
                    </td>
                  </tr>
                ) : (
                  suppliers.map((supplier) => (
                    <tr
                      key={supplier.id}
                      className="hover:bg-[#F8FBFD]"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                        #{supplier.id}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                        {supplier.name}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {supplier.company || "—"}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {supplier.email}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {supplier.phone}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                          {supplier.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Purchases */}
      <div className="mt-8">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Purchase Orders
          </h2>

          <p className="text-sm text-[#71899A]">
            Track material purchases and goods received.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D8E4EC] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="border-b border-[#D8E4EC] bg-[#F8FBFD]">
                <tr>
                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    ID
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Supplier
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Material
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Quantity
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                    Date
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
                      colSpan={8}
                      className="px-5 py-10 text-center text-sm text-[#71899A]"
                    >
                      Loading purchases...
                    </td>
                  </tr>
                ) : purchases.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-10 text-center text-sm text-[#71899A]"
                    >
                      No purchases found.
                    </td>
                  </tr>
                ) : (
                  purchases.map((purchase) => (
                    <tr
                      key={purchase.id}
                      className="hover:bg-[#F8FBFD]"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                        #{purchase.id}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        Supplier #{purchase.supplierId}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        Material #{purchase.materialId}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {purchase.quantity}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                        ₹{purchase.totalAmount}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {purchase.purchaseDate}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            purchase.status === "received"
                              ? "bg-green-50 text-green-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {purchase.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          {purchase.status === "pending" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleReceivePurchase(
                                  purchase.id,
                                )
                              }
                              className="rounded-md bg-green-50 px-3 py-2 text-xs font-bold text-green-700 hover:bg-green-100"
                            >
                              Receive
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              handleDeletePurchase(
                                purchase.id,
                              )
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
      </div>

      {/* Supplier Modal */}
      {showSupplierForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div className="my-4 w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  Add Supplier
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Register a new supplier.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowSupplierForm(false)}
                className="text-xl text-[#71899A]"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleCreateSupplier}
              className="space-y-4 p-6"
            >
              <input
                type="text"
                placeholder="Supplier Name"
                value={supplierName}
                onChange={(event) =>
                  setSupplierName(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="email"
                placeholder="Email"
                value={supplierEmail}
                onChange={(event) =>
                  setSupplierEmail(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="tel"
                placeholder="Phone"
                value={supplierPhone}
                onChange={(event) =>
                  setSupplierPhone(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="text"
                placeholder="Company"
                value={supplierCompany}
                onChange={(event) =>
                  setSupplierCompany(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <textarea
                placeholder="Address"
                value={supplierAddress}
                onChange={(event) =>
                  setSupplierAddress(event.target.value)
                }
                rows={3}
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-[#123B5D] px-4 py-3 text-sm font-bold text-white hover:bg-[#0E304B]"
              >
                Add Supplier
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Purchase Modal */}
      {showPurchaseForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div className="my-4 w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  New Purchase
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Create a purchase order.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPurchaseForm(false)}
                className="text-xl text-[#71899A]"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleCreatePurchase}
              className="space-y-4 p-6"
            >
              <select
                value={supplierId}
                onChange={(event) =>
                  setSupplierId(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] bg-white px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              >
                <option value="">
                  Select Supplier
                </option>

                {suppliers.map((supplier) => (
                  <option
                    key={supplier.id}
                    value={supplier.id}
                  >
                    #{supplier.id} — {supplier.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Material ID"
                value={materialId}
                onChange={(event) =>
                  setMaterialId(event.target.value)
                }
                required
                min="1"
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

              <input
                type="number"
                placeholder="Total Amount"
                value={totalAmount}
                onChange={(event) =>
                  setTotalAmount(event.target.value)
                }
                required
                min="0"
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#526B7A]">
                  Purchase Date
                </label>

                <input
                  type="date"
                  value={purchaseDate}
                  onChange={(event) =>
                    setPurchaseDate(event.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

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
                Create Purchase
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Procurement