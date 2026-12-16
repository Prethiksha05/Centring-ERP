import { useEffect, useState, type FormEvent } from "react"
import {
  createMaintenance,
  deleteMaintenance,
  getMaintenance,
  updateMaintenance,
  type Maintenance as MaintenanceRecord,
} from "../services/maintenanceService"

function Maintenance() {
  const [records, setRecords] = useState<MaintenanceRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showForm, setShowForm] = useState(false)

  const [materialId, setMaterialId] = useState("")
  const [issue, setIssue] = useState("")
  const [assignedTo, setAssignedTo] = useState("")
  const [startDate, setStartDate] = useState("")
  const [cost, setCost] = useState("")
  const [notes, setNotes] = useState("")

  async function loadMaintenance() {
    try {
      setLoading(true)
      const data = await getMaintenance()
      setRecords(data)
      setError("")
    } catch (error) {
      console.error(error)
      setError("Unable to load maintenance records.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMaintenance()
  }, [])

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    try {
      await createMaintenance({
        materialId: Number(materialId),
        issue,
        assignedTo,
        startDate,
        cost: Number(cost) || 0,
        notes,
      })

      setMaterialId("")
      setIssue("")
      setAssignedTo("")
      setStartDate("")
      setCost("")
      setNotes("")
      setShowForm(false)

      await loadMaintenance()
    } catch (error) {
      console.error(error)
      setError("Unable to create maintenance record.")
    }
  }

  async function handleComplete(id: number) {
    try {
      await updateMaintenance(id, {
        status: "completed",
        completionDate: new Date()
          .toISOString()
          .split("T")[0],
      })

      await loadMaintenance()
    } catch (error) {
      console.error(error)
      setError("Unable to update maintenance record.")
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this maintenance record?")) {
      return
    }

    try {
      await deleteMaintenance(id)
      await loadMaintenance()
    } catch (error) {
      console.error(error)
      setError("Unable to delete maintenance record.")
    }
  }

  const pendingCount = records.filter(
    (record) => record.status === "pending",
  ).length

  const completedCount = records.filter(
    (record) => record.status === "completed",
  ).length

  const totalCost = records.reduce(
    (total, record) => total + Number(record.cost || 0),
    0,
  )

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F80ED]">
            Operations
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Maintenance
          </h1>

          <p className="mt-1 text-sm text-[#71899A]">
            Track damaged materials, repairs and maintenance costs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0E304B]"
        >
          + New Maintenance
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Summary */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Total Records
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            {records.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Pending
          </p>

          <p className="mt-2 text-2xl font-bold text-amber-600">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Completed
          </p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {completedCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
          <p className="text-sm text-[#71899A]">
            Total Cost
          </p>

          <p className="mt-2 text-2xl font-bold text-[#102A43]">
            ₹{totalCost}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="mt-8 overflow-hidden rounded-xl border border-[#D8E4EC] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="border-b border-[#D8E4EC] bg-[#F8FBFD]">
              <tr>
                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  ID
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Material
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Issue
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Assigned To
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Start Date
                </th>

                <th className="px-5 py-4 text-xs font-bold uppercase text-[#71899A]">
                  Cost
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
                    Loading maintenance records...
                  </td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-sm text-[#71899A]"
                  >
                    No maintenance records found.
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-[#F8FBFD]"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                      #{record.id}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      Material #{record.materialId}
                    </td>

                    <td className="max-w-[220px] px-5 py-4 text-sm text-[#526B7A]">
                      {record.issue}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {record.assignedTo || "—"}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#526B7A]">
                      {record.startDate || "—"}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                      ₹{record.cost}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          record.status === "completed"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        {record.status !== "completed" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleComplete(record.id)
                            }
                            className="rounded-md bg-green-50 px-3 py-2 text-xs font-bold text-green-700 hover:bg-green-100"
                          >
                            Complete
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(record.id)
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

      {/* Create Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/40 p-4">
          <div className="my-4 w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8EEF2] px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  New Maintenance Record
                </h2>

                <p className="mt-1 text-xs text-[#71899A]">
                  Record a material maintenance issue.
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
              onSubmit={handleCreate}
              className="space-y-4 p-6"
            >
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
                type="text"
                placeholder="Issue / Problem"
                value={issue}
                onChange={(event) =>
                  setIssue(event.target.value)
                }
                required
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <input
                type="text"
                placeholder="Assigned To"
                value={assignedTo}
                onChange={(event) =>
                  setAssignedTo(event.target.value)
                }
                className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
              />

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#526B7A]">
                  Start Date
                </label>

                <input
                  type="date"
                  value={startDate}
                  onChange={(event) =>
                    setStartDate(event.target.value)
                  }
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <input
                type="number"
                placeholder="Maintenance Cost"
                value={cost}
                onChange={(event) =>
                  setCost(event.target.value)
                }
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
                Create Maintenance Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Maintenance