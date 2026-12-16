import { Link } from "react-router-dom"

const workflowSteps = [
  "Customer Enquiry",
  "Customer & Quotation",
  "Rental Order",
  "Materials Issued",
  "Return & Inspection",
  "Billing & Payment",
]

const features = [
  "Fast data entry",
  "Clear operational tables",
  "Role-based access",
  "Connected business records",
  "Responsive workspace",
  "Centralized information",
]

const solutions = [
  {
    number: "01",
    title: "Inventory",
    description:
      "Track materials, quantities, availability and stock movement.",
  },
  {
    number: "02",
    title: "Rentals & Orders",
    description:
      "Manage rental orders, material issue, returns and rental closure.",
  },
  {
    number: "03",
    title: "Customers",
    description:
      "Manage enquiries, customers, quotations and customer records.",
  },
  {
    number: "04",
    title: "Finance",
    description:
      "Manage invoices, billing, payments and financial records.",
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-[#F4F8FB] text-[#102A43]">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="sticky top-0 z-50 border-b border-[#D8E4EC] bg-white/95 backdrop-blur">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

          <Link to="/" className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-lg font-bold text-white">
              C
            </div>

            <div>
              <p className="font-bold tracking-tight text-[#102A43]">
                CENTRING
              </p>

              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#71899A]">
                Enterprise Resource Planning
              </p>
            </div>

          </Link>


          <nav className="hidden items-center gap-8 md:flex">

            <a
              href="#solutions"
              className="text-sm font-semibold text-[#526B7A] transition hover:text-[#2F80ED]"
            >
              Solutions
            </a>

            <a
              href="#workflow"
              className="text-sm font-semibold text-[#526B7A] transition hover:text-[#2F80ED]"
            >
              Workflow
            </a>

            <a
              href="#operations"
              className="text-sm font-semibold text-[#526B7A] transition hover:text-[#2F80ED]"
            >
              Operations
            </a>

          </nav>


          <div className="flex items-center gap-4">

            <Link
              to="/sign-in"
              className="hidden text-sm font-bold text-[#123B5D] transition hover:text-[#2F80ED] sm:block"
            >
              Sign in
            </Link>

            <Link
              to="/sign-in"
              className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0D304A]"
            >
              Access ERP
            </Link>

          </div>

        </div>

      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="border-b border-[#D8E4EC] bg-white">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* LEFT SIDE */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F80ED]">
                Construction Rental ERP
              </p>


              <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#102A43] sm:text-5xl lg:text-6xl">

                One connected system for your

                <span className="text-[#2F80ED]">
                  {" "}entire operation.
                </span>

              </h1>


              <p className="mt-6 max-w-xl text-base leading-7 text-[#71899A]">
                Manage customers, inventory, rentals, procurement,
                maintenance and finance through one structured ERP
                workspace.
              </p>


              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/sign-in"
                  className="rounded-lg bg-[#123B5D] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0D304A]"
                >
                  Access ERP
                </Link>

                <a
                  href="#workflow"
                  className="rounded-lg border border-[#C9D8E2] bg-white px-6 py-3 text-sm font-bold text-[#123B5D] transition hover:border-[#2F80ED] hover:text-[#2F80ED]"
                >
                  Explore workflow
                </a>

              </div>


              {/* HERO STATS */}

              <div className="mt-10 flex max-w-xl items-center border-t border-[#E1E9EE] pt-6">

                <div className="flex-1">
                  <p className="text-2xl font-bold text-[#123B5D]">
                    08
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#8296A4]">
                    Core modules
                  </p>
                </div>


                <div className="h-10 w-px bg-[#DCE5EB]" />


                <div className="flex-1 pl-6">
                  <p className="text-2xl font-bold text-[#123B5D]">
                    01
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#8296A4]">
                    Connected system
                  </p>
                </div>


                <div className="h-10 w-px bg-[#DCE5EB]" />


                <div className="flex-1 pl-6">
                  <p className="text-2xl font-bold text-[#123B5D]">
                    360°
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#8296A4]">
                    Operations view
                  </p>
                </div>

              </div>

            </div>


            {/* RIGHT SIDE VIDEO */}

            <div className="relative">

              <div className="absolute -inset-5 rounded-3xl bg-[#2F80ED]/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl border border-[#C9D8E2] bg-[#123B5D] p-2 shadow-2xl">

                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">

                  <video
                    src="/videos/centring-dashboard.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071E30]/60 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5">

                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#91C8EB]">
                      CENTRING ERP
                    </p>

                    <p className="mt-1 text-sm font-bold text-white">
                      Connected operations
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SOLUTIONS
      ===================================================== */}

      <section
        id="solutions"
        className="border-b border-[#D8E4EC] bg-[#F4F8FB]"
      >

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F80ED]">
                Operations platform
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                Everything connected.
              </h2>

            </div>


            <p className="max-w-lg text-sm leading-6 text-[#71899A]">
              A single workspace connecting the operational areas that
              keep your rental business moving.
            </p>

          </div>


          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {solutions.map((solution) => (

              <div
                key={solution.number}
                className="group rounded-xl border border-[#D8E4EC] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#AFCBE0] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold text-[#2F80ED]">
                    {solution.number}
                  </span>

                  <span className="text-[#AABBC6] transition group-hover:text-[#2F80ED]">
                    →
                  </span>

                </div>


                <h3 className="mt-8 text-lg font-bold text-[#102A43]">
                  {solution.title}
                </h3>


                <p className="mt-3 text-sm leading-6 text-[#71899A]">
                  {solution.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WORKFLOW
      ===================================================== */}

      <section
        id="workflow"
        className="border-b border-[#D8E4EC] bg-[#F4F8FB]"
      >

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">

            {/* LEFT — NEW IMAGE */}

            <div className="flex items-center justify-center lg:sticky lg:top-28">

              <div className="w-full overflow-hidden rounded-2xl border border-[#D2DEE6] bg-[#123B5D] shadow-xl">

                <img
                  src="/images/rental-workflow.jpg"
                  alt="CENTRING ERP connected rental workflow"
                  className="block h-auto w-full object-contain"
                />

              </div>

            </div>


            {/* RIGHT — SAME CONTENT STYLE */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F80ED]">
                Rental lifecycle
              </p>


              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-5xl">
                From enquiry to completed rental.
              </h2>


              <p className="mt-6 max-w-xl text-lg leading-8 text-[#71899A]">
                Keep every important stage connected instead of managing
                separate records across different systems.
              </p>


              <div className="mt-10 space-y-5">

                {workflowSteps.map((step, index) => (

                  <div
                    key={step}
                    className="group flex items-center gap-5 rounded-xl border border-[#D8E4EC] bg-white px-6 py-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#9FC4DF] hover:shadow-md"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#123B5D] text-sm font-bold text-white transition group-hover:bg-[#2F80ED]">
                      {String(index + 1).padStart(2, "0")}
                    </div>


                    <p className="text-base font-semibold text-[#123B5D]">
                      {step}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DESIGNED FOR OPERATIONS
      ===================================================== */}

      <section
        id="operations"
        className="border-b border-[#D8E4EC] bg-white"
      >

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">

            {/* LEFT */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F80ED]">
                Designed for operations
              </p>


              <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-[#102A43] sm:text-5xl">
                Clear information.
                <br />
                Faster decisions.
                <br />
                Better control.
              </h2>


              <p className="mt-7 max-w-xl text-lg leading-8 text-[#71899A]">
                CENTRING is designed around practical business workflows,
                with clear records, visible status information and connected
                operational processes.
              </p>

            </div>


            {/* RIGHT */}

            <div className="grid gap-4 sm:grid-cols-2">

              {features.map((feature) => (

                <div
                  key={feature}
                  className="flex min-h-[78px] items-center gap-4 rounded-xl border border-[#D8E4EC] bg-[#F8FBFD] px-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#9FC4DF] hover:bg-white hover:shadow-sm"
                >

                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#2F80ED]" />

                  <p className="text-base font-semibold text-[#123B5D]">
                    {feature}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="bg-[#123B5D]">

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#91C8EB]">
                CENTRING ERP
              </p>


              <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Bring your operations together.
              </h2>


              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#C4D9E8]">
                Manage your business processes through one connected
                enterprise resource planning platform.
              </p>

            </div>


            <Link
              to="/sign-in"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-bold text-[#123B5D] shadow-lg transition hover:-translate-y-1 hover:bg-[#F3F8FC]"
            >
              Sign in to CENTRING
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="border-t border-[#D8E4EC] bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <div>

            <p className="font-bold text-[#102A43]">
              CENTRING
            </p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8296A4]">
              Enterprise Resource Planning
            </p>

          </div>


          <p className="text-xs text-[#8296A4]">
            Connected operations for construction rental businesses.
          </p>

        </div>

      </footer>

    </div>
  )
}

export default Home