import { useEffect, useState } from "react"

const API = "http://localhost:3000/settings"

type SettingsData = {
  companyName: string
  companyEmail: string
  companyPhone: string
  companyAddress: string
  currency: string
  timezone: string
  dateFormat: string
  measurementUnit: string

  emailNotifications: boolean
  rentalNotifications: boolean
  paymentNotifications: boolean
  lowStockNotifications: boolean

  quotationPrefix: string
  rentalPrefix: string
  invoicePrefix: string
  paymentPrefix: string
  purchasePrefix: string

  customerPortalEnabled: boolean
  websiteEnquiriesEnabled: boolean
  maintenanceEnabled: boolean

  backupStatus: string
  lastBackupAt: string | null
}

const initialSettings: SettingsData = {
  companyName: "CENTRING ERP",
  companyEmail: "",
  companyPhone: "",
  companyAddress: "",
  currency: "INR",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
  measurementUnit: "metric",

  emailNotifications: true,
  rentalNotifications: true,
  paymentNotifications: true,
  lowStockNotifications: true,

  quotationPrefix: "QUO-",
  rentalPrefix: "REN-",
  invoicePrefix: "INV-",
  paymentPrefix: "PAY-",
  purchasePrefix: "PO-",

  customerPortalEnabled: true,
  websiteEnquiriesEnabled: true,
  maintenanceEnabled: true,

  backupStatus: "Not configured",
  lastBackupAt: null,
}

function Settings() {
  const [settings, setSettings] = useState<SettingsData>(initialSettings)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    loadSettings()
  }, [])

  async function loadSettings() {
    try {
      const response = await fetch(API)

      if (!response.ok) {
        throw new Error("Failed to load settings")
      }

      const data = await response.json()

      setSettings({
        ...initialSettings,
        ...data,
      })
    } catch {
      setMessage("Unable to load settings")
    } finally {
      setLoading(false)
    }
  }

  function updateField<K extends keyof SettingsData>(
    field: K,
    value: SettingsData[K],
  ) {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function saveSettings() {
    setSaving(true)
    setMessage("")

    try {
      const response = await fetch(API, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      })

      if (!response.ok) {
        throw new Error("Failed to save settings")
      }

      const data = await response.json()

      setSettings({
        ...initialSettings,
        ...data,
      })

      setMessage("Settings saved successfully.")
    } catch {
      setMessage("Unable to save settings.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-sm text-slate-500">Loading settings...</p>
      </div>
    )
  }

  return (
    <div className="min-h-full bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Administration
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-950">
              Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage business configuration, localization, notifications and
              platform settings.
            </p>
          </div>

          <button
            onClick={saveSettings}
            disabled={saving}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
            {message}
          </div>
        )}

        <div className="space-y-6">
          {/* BUSINESS */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Business Settings
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Configure the business identity used throughout CENTRING ERP.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Field
                label="Company Name"
                value={settings.companyName}
                onChange={(value) => updateField("companyName", value)}
              />

              <Field
                label="Company Email"
                value={settings.companyEmail}
                onChange={(value) => updateField("companyEmail", value)}
              />

              <Field
                label="Company Phone"
                value={settings.companyPhone}
                onChange={(value) => updateField("companyPhone", value)}
              />

              <Field
                label="Company Address"
                value={settings.companyAddress}
                onChange={(value) => updateField("companyAddress", value)}
              />
            </div>
          </section>

          {/* LOCALIZATION */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Localization
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Configure currency, timezone, date format and measurement units.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <SelectField
                label="Currency"
                value={settings.currency}
                options={["INR", "USD", "EUR", "GBP"]}
                onChange={(value) => updateField("currency", value)}
              />

              <SelectField
                label="Timezone"
                value={settings.timezone}
                options={[
                  "Asia/Kolkata",
                  "Asia/Dubai",
                  "Asia/Singapore",
                  "UTC",
                ]}
                onChange={(value) => updateField("timezone", value)}
              />

              <SelectField
                label="Date Format"
                value={settings.dateFormat}
                options={["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]}
                onChange={(value) => updateField("dateFormat", value)}
              />

              <SelectField
                label="Measurement Unit"
                value={settings.measurementUnit}
                options={["metric", "imperial"]}
                onChange={(value) => updateField("measurementUnit", value)}
              />
            </div>
          </section>

          {/* DOCUMENT NUMBERING */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Document Numbering
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Configure prefixes used for business documents.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <Field
                label="Quotation Prefix"
                value={settings.quotationPrefix}
                onChange={(value) => updateField("quotationPrefix", value)}
              />

              <Field
                label="Rental Prefix"
                value={settings.rentalPrefix}
                onChange={(value) => updateField("rentalPrefix", value)}
              />

              <Field
                label="Invoice Prefix"
                value={settings.invoicePrefix}
                onChange={(value) => updateField("invoicePrefix", value)}
              />

              <Field
                label="Payment Prefix"
                value={settings.paymentPrefix}
                onChange={(value) => updateField("paymentPrefix", value)}
              />

              <Field
                label="Purchase Prefix"
                value={settings.purchasePrefix}
                onChange={(value) => updateField("purchasePrefix", value)}
              />
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Notification Preferences
            </h2>

            <div className="mt-5 divide-y divide-slate-100">
              <Toggle
                label="Email Notifications"
                description="Allow email notifications for permitted business events."
                checked={settings.emailNotifications}
                onChange={(value) =>
                  updateField("emailNotifications", value)
                }
              />

              <Toggle
                label="Rental Notifications"
                description="Rental due dates and operational updates."
                checked={settings.rentalNotifications}
                onChange={(value) =>
                  updateField("rentalNotifications", value)
                }
              />

              <Toggle
                label="Payment Notifications"
                description="Payment and invoice related notifications."
                checked={settings.paymentNotifications}
                onChange={(value) =>
                  updateField("paymentNotifications", value)
                }
              />

              <Toggle
                label="Low Stock Notifications"
                description="Notify authorized users when stock is low."
                checked={settings.lowStockNotifications}
                onChange={(value) =>
                  updateField("lowStockNotifications", value)
                }
              />
            </div>
          </section>

          {/* FEATURES */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Feature Flags
            </h2>

            <div className="mt-5 divide-y divide-slate-100">
              <Toggle
                label="Customer Portal"
                description="Enable customer portal functionality."
                checked={settings.customerPortalEnabled}
                onChange={(value) =>
                  updateField("customerPortalEnabled", value)
                }
              />

              <Toggle
                label="Website & Enquiries"
                description="Enable website enquiry and lead workflows."
                checked={settings.websiteEnquiriesEnabled}
                onChange={(value) =>
                  updateField("websiteEnquiriesEnabled", value)
                }
              />

              <Toggle
                label="Maintenance"
                description="Enable maintenance and condition management."
                checked={settings.maintenanceEnabled}
                onChange={(value) =>
                  updateField("maintenanceEnabled", value)
                }
              />
            </div>
          </section>

          {/* BACKUP */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Backup Status
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Current Status
                </p>

                <p className="mt-2 text-lg font-bold text-slate-900">
                  {settings.backupStatus}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Last Backup
                </p>

                <p className="mt-2 text-lg font-bold text-slate-900">
                  {settings.lastBackupAt || "No backup recorded"}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>

      <input
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div>
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={[
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-blue-600" : "bg-slate-300",
        ].join(" ")}
      >
        <span
          className={[
            "absolute top-1 h-4 w-4 rounded-full bg-white transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          ].join(" ")}
        />
      </button>
    </div>
  )
}

export default Settings