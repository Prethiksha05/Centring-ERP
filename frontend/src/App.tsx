import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom"

import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"

import Home from "./pages/Home"
import SignIn from "./pages/SignIn"
import CreateAccount from "./pages/CreateAccount"
import Profile from "./pages/Profile"

import Dashboard from "./pages/Dashboard"
import Customers from "./pages/Customers"
import Inventory from "./pages/Inventory"
import Rentals from "./pages/Rentals"
import Maintenance from "./pages/Maintenance"
import Procurement from "./pages/Procurement"
import Employees from "./pages/Employees"
import Billing from "./pages/Billing"
import Payments from "./pages/Payments"
import Expenses from "./pages/Expenses"
import FinancialReports from "./pages/FinancialReports"
import Settings from "./pages/Settings"

function PlaceholderPage({
  title,
}: {
  title: string
}) {
  return (
    <div className="p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        CENTRING ERP
      </p>

      <h1 className="mt-2 text-2xl font-semibold text-slate-900">
        {title}
      </h1>

      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-8">
        <p className="text-sm text-slate-500">
          This module is ready for development.
        </p>
      </div>
    </div>
  )
}

function ProtectedRoute() {
  const user = localStorage.getItem("centringUser")

  if (!user) {
    return <Navigate to="/sign-in" replace />
  }

  return <Outlet />
}

function ERPLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC PAGES
        ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/sign-in"
          element={<SignIn />}
        />

        <Route
          path="/create-account"
          element={<CreateAccount />}
        />

        {/* =========================
            PROTECTED ERP PAGES
        ========================= */}

        <Route element={<ProtectedRoute />}>

          <Route element={<ERPLayout />}>

            {/* =========================
                DASHBOARD
            ========================= */}

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            {/* =========================
                OPERATIONS
            ========================= */}

            <Route
              path="/inventory"
              element={<Inventory />}
            />

            <Route
              path="/rentals"
              element={<Rentals />}
            />

            <Route
              path="/customers"
              element={<Customers />}
            />

            <Route
              path="/maintenance"
              element={<Maintenance />}
            />

            {/* =========================
                FINANCE
            ========================= */}

            <Route
              path="/billing"
              element={<Billing />}
            />

            <Route
              path="/payments"
              element={<Payments />}
            />

            <Route
              path="/expenses"
              element={<Expenses />}
            />

            <Route
              path="/financial-reports"
              element={<FinancialReports />}
            />

            {/* =========================
                MANAGEMENT
            ========================= */}

            <Route
              path="/procurement"
              element={<Procurement />}
            />

            <Route
              path="/employees"
              element={<Employees />}
            />

            <Route
              path="/customer-portal"
              element={
                <PlaceholderPage title="Customer Portal" />
              }
            />

            <Route
              path="/enquiries"
              element={
                <PlaceholderPage title="Website & Enquiries" />
              }
            />

            {/* =========================
                ADMINISTRATION
            ========================= */}

            <Route
              path="/notifications"
              element={
                <PlaceholderPage title="Notifications" />
              }
            />

            <Route
              path="/activity-logs"
              element={
                <PlaceholderPage title="Activity Logs" />
              }
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

          </Route>

        </Route>

        {/* =========================
            UNKNOWN ROUTE
        ========================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App