import { useEffect, useMemo, useState } from "react"

import {
  createMaterial,
  deleteMaterial,
  getMaterials,
  updateMaterial,
  type Material,
} from "../services/inventoryService"

type FormData = {
  name: string
  category: string
  quantity: string
  description: string
}

const emptyForm: FormData = {
  name: "",
  category: "",
  quantity: "",
  description: "",
}

function Inventory() {
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<FormData>(emptyForm)

  async function loadMaterials() {
    try {
      setLoading(true)
      setError("")

      const data = await getMaterials()
      setMaterials(data)
    } catch {
      setError("Unable to load inventory.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMaterials()
  }, [])

  const filteredMaterials = useMemo(() => {
    const value = search.toLowerCase()

    return materials.filter(
      (material) =>
        material.name.toLowerCase().includes(value) ||
        material.category.toLowerCase().includes(value),
    )
  }, [materials, search])

  const totalQuantity = materials.reduce(
    (sum, material) => sum + material.quantity,
    0,
  )

  const availableQuantity = materials.reduce(
    (sum, material) => sum + material.availableQuantity,
    0,
  )

  const rentedQuantity = materials.reduce(
    (sum, material) => sum + material.rentedQuantity,
    0,
  )

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEditModal(material: Material) {
    setEditingId(material.id)

    setForm({
      name: material.name,
      category: material.category,
      quantity: String(material.quantity),
      description: material.description || "",
    })

    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (!form.name || !form.category || !form.quantity) {
      return
    }

    try {
      if (editingId !== null) {
        await updateMaterial(editingId, {
          name: form.name,
          category: form.category,
          quantity: Number(form.quantity),
          description: form.description,
        })
      } else {
        await createMaterial({
          name: form.name,
          category: form.category,
          quantity: Number(form.quantity),
          description: form.description,
        })
      }

      closeModal()
      await loadMaterials()
    } catch {
      alert("Unable to save material.")
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this material?",
    )

    if (!confirmed) {
      return
    }

    try {
      await deleteMaterial(id)
      await loadMaterials()
    } catch {
      alert("Unable to delete material.")
    }
  }

  return (
    <div className="min-h-full bg-[#F7FAFC] p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F80ED]">
              Operations
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#102A43]">
              Inventory
            </h1>

            <p className="mt-1 text-sm text-[#71899A]">
              Manage centering materials, stock levels and availability.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D2F49]"
          >
            + Add Material
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Material Types
            </p>
            <p className="mt-2 text-3xl font-bold text-[#102A43]">
              {materials.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Total Quantity
            </p>
            <p className="mt-2 text-3xl font-bold text-[#102A43]">
              {totalQuantity}
            </p>
          </div>

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Available
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {availableQuantity}
            </p>
          </div>

          <div className="rounded-xl border border-[#D8E4EC] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
              Rented
            </p>
            <p className="mt-2 text-3xl font-bold text-[#2F80ED]">
              {rentedQuantity}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-[#D8E4EC] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#E8EEF2] p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">
                Materials
              </h2>

              <p className="mt-1 text-xs text-[#8A9CAA]">
                Current inventory records
              </p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search materials..."
              className="h-10 w-full rounded-lg border border-[#D8E4EC] bg-[#F8FBFD] px-4 text-sm outline-none focus:border-[#2F80ED] md:w-72"
            />
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-[#71899A]">
              Loading inventory...
            </div>
          ) : error ? (
            <div className="p-10 text-center text-sm text-red-600">
              {error}
            </div>
          ) : filteredMaterials.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-[#102A43]">
                No materials found
              </p>

              <p className="mt-2 text-sm text-[#71899A]">
                Add your first centering material.
              </p>

              <button
                type="button"
                onClick={openAddModal}
                className="mt-5 rounded-lg bg-[#2F80ED] px-5 py-2.5 text-sm font-bold text-white"
              >
                Add Material
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b border-[#E8EEF2] bg-[#F8FBFD]">
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Material
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Category
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Total
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Available
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Rented
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Status
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#8A9CAA]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMaterials.map((material) => (
                    <tr
                      key={material.id}
                      className="border-b border-[#E8EEF2] last:border-0 hover:bg-[#FAFCFE]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#102A43]">
                          {material.name}
                        </p>

                        {material.description && (
                          <p className="mt-1 max-w-xs truncate text-xs text-[#8A9CAA]">
                            {material.description}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#526B7A]">
                        {material.category}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#102A43]">
                        {material.quantity}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-emerald-600">
                        {material.availableQuantity}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#2F80ED]">
                        {material.rentedQuantity}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            material.status === "available"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {material.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(material)}
                            className="rounded-md border border-[#D8E4EC] px-3 py-1.5 text-xs font-bold text-[#526B7A] hover:bg-[#F3F8FC]"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(material.id)}
                            className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="border-b border-[#E8EEF2] px-6 py-5">
              <h2 className="text-xl font-bold text-[#102A43]">
                {editingId !== null ? "Edit Material" : "Add Material"}
              </h2>

              <p className="mt-1 text-sm text-[#71899A]">
                Enter the material details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Material Name
                </label>

                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      name: event.target.value,
                    })
                  }
                  placeholder="Example: Steel Prop"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Category
                </label>

                <input
                  value={form.category}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      category: event.target.value,
                    })
                  }
                  placeholder="Example: Props"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Quantity
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.quantity}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      quantity: event.target.value,
                    })
                  }
                  placeholder="Example: 100"
                  className="h-11 w-full rounded-lg border border-[#D8E4EC] px-4 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#526B7A]">
                  Description
                </label>

                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      description: event.target.value,
                    })
                  }
                  placeholder="Optional description"
                  rows={3}
                  className="w-full rounded-lg border border-[#D8E4EC] px-4 py-3 text-sm outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-[#D8E4EC] px-5 py-2.5 text-sm font-bold text-[#526B7A]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-bold text-white"
                >
                  {editingId !== null ? "Save Changes" : "Add Material"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Inventory