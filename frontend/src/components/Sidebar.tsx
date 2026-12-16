import { NavLink } from "react-router-dom"

const navigation = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", path: "/dashboard" },
    ],
  },
  {
    title: "Operations",
    items: [
      { name: "Inventory", path: "/inventory" },
      { name: "Rentals & Orders", path: "/rentals" },
      { name: "Customers", path: "/customers" },
      { name: "Maintenance", path: "/maintenance" },
    ],
  },
  {
    title: "Finance",
    items: [
      { name: "Invoices & Billing", path: "/billing" },
      { name: "Payments", path: "/payments" },
      { name: "Expenses", path: "/expenses" },
      { name: "Financial Reports", path: "/financial-reports" },
    ],
  },
  {
    title: "Management",
    items: [
      { name: "Purchases & Suppliers", path: "/procurement" },
      { name: "Employees", path: "/employees" },
      { name: "Customer Portal", path: "/customer-portal" },
      { name: "Website & Enquiries", path: "/enquiries" },
    ],
  },
  {
    title: "Administration",
    items: [
      { name: "Notifications", path: "/notifications" },
      { name: "Activity Logs", path: "/activity-logs" },
      { name: "Settings", path: "/settings" },
    ],
  },
]

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      
      {/* Brand */}
      <div className="border-b border-slate-200 px-6 py-6">
        <h1 className="text-xl font-bold tracking-tight text-slate-950">
          CENTRING
        </h1>

        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          Enterprise Resource Planning
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        {navigation.map((section) => (
          <div key={section.title} className="mb-7">
            
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    [
                      "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                    ].join(" ")
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-200 p-4">
        <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-3">
          <p className="text-xs font-semibold text-slate-800">
            CENTRING ERP
          </p>

          <p className="mt-1 text-[11px] text-slate-500">
            Business Management System
          </p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar