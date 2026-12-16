# 🏗️ CENTRING ERP – Enterprise Resource Planning System

<p align="center">
  <strong>A Centralized ERP Platform for Construction Centring, Equipment Rental and Business Operations Management</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Centring%20ERP-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Frontend-React%20%7C%20TypeScript-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-NestJS-E0234E?style=for-the-badge&logo=nestjs" />
  <img src="https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite" />
  <img src="https://img.shields.io/badge/Status-Development-orange?style=for-the-badge" />
</p>

---

## 📌 1. Project Overview

**Centring ERP** is a centralized Enterprise Resource Planning (ERP) application designed to streamline and manage the day-to-day business operations of centring and construction equipment rental businesses.

Managing construction equipment, customer information, employee records, rentals, inventory, procurement, maintenance, billing and financial transactions through separate systems can lead to operational difficulties, data inconsistencies and inefficient workflows.

Centring ERP aims to bring these essential business operations together in one integrated platform.

The application provides a centralized interface through which businesses can manage their operational activities, monitor business information, maintain records and organize financial transactions.

The platform follows a modular architecture with a React-based frontend and a NestJS-based backend, allowing different business functionalities to be organized into independent modules.

### 🎯 Project Objectives

- Centralize business operations in a single ERP platform.
- Simplify construction equipment rental management.
- Maintain customer and employee information.
- Organize inventory and procurement activities.
- Manage billing, payments and financial records.
- Track equipment maintenance activities.
- Improve operational visibility through dashboards and reports.
- Reduce manual administrative work.
- Provide a scalable foundation for future business automation.

---

## 🚀 2. Key Features and Modules

Centring ERP is organized into multiple functional modules.

### 2.1 Dashboard Management

The dashboard provides a centralized overview of business operations.

**Key functionalities:**
- Centralized business dashboard.
- Organized operational information.
- Quick access to different ERP modules.
- Business activity overview.
- Navigation between major management sections.

### 2.2 Customer Management

The Customer Management module organizes customer-related information.

**Key functionalities:**
- Customer information management.
- Customer record organization.
- Customer details maintenance.
- Centralized customer records.

### 2.3 Employee Management

The Employee Management module helps organize workforce-related information.

**Key functionalities:**
- Employee record management.
- Employee information maintenance.
- Centralized employee details.
- Employee management interface.

### 2.4 Equipment Rental Management

The Rental Management module supports the organization of equipment rental operations.

**Key functionalities:**
- Rental management interface.
- Rental record organization.
- Centralized rental-related information.
- Rental workflow management.

### 2.5 Inventory Management

The Inventory Management module provides an organized approach to managing materials and inventory records.

**Key functionalities:**
- Material information management.
- Inventory record organization.
- Material-related operations.
- Centralized inventory interface.

### 2.6 Procurement Management

The Procurement module organizes purchasing and supplier-related operations.

**Key functionalities:**
- Supplier information management.
- Purchase record management.
- Procurement workflow organization.
- Centralized procurement information.

### 2.7 Billing Management

The Billing module supports the organization of business billing operations.

**Key functionalities:**
- Billing management interface.
- Invoice-related records.
- Centralized billing information.
- Billing workflow organization.

### 2.8 Payment Management

The Payment module provides an interface for managing payment-related information.

**Key functionalities:**
- Payment record management.
- Payment information organization.
- Centralized payment records.

### 2.9 Expense Management

The Expense module helps organize business expenditure information.

**Key functionalities:**
- Expense management interface.
- Expense record organization.
- Centralized expenditure information.

### 2.10 Financial Management

The Finance module provides a centralized interface for financial operations.

**Key functionalities:**
- Financial information management.
- Expense-related financial records.
- Organized financial operations.

### 2.11 Financial Reports

The Financial Reports module provides a dedicated interface for organizing financial reporting information.

**Key functionalities:**
- Financial reporting interface.
- Organized financial information.
- Centralized reporting section.

### 2.12 Maintenance Management

The Maintenance module organizes equipment maintenance-related operations.

**Key functionalities:**
- Maintenance record management.
- Equipment maintenance information.
- Centralized maintenance operations.

### 2.13 User Authentication and Account Management

The application includes dedicated account-related interfaces.

**Key functionalities:**
- Sign-in interface.
- Account creation interface.
- User profile management.
- Settings management.

---

## 🏛️ 3. System Architecture

Centring ERP follows a modular frontend-backend architecture.

The frontend handles the user interface and user interactions, while the backend organizes application logic and business modules.

### Architecture Overview

```text
                  CENTRING ERP
                       |
          +------------+------------+
          |                         |
     FRONTEND                    BACKEND
          |                         |
   React + TypeScript         NestJS + TypeScript
          |                         |
   Vite Development           Application Modules
       Server                       |
          |             +-----------+-----------+
          |             |           |           |
      UI Pages       Customers   Employees   Inventory
          |             |           |           |
      Components     Billing     Rentals    Procurement
          |             |           |           |
      Services       Payments    Expenses   Maintenance
          |             |           |           |
          +-------------+-----------+-----------+
                        |
                 Business Data Layer
```

### Frontend Architecture

The frontend is responsible for:
- Rendering application pages.
- Providing user interaction.
- Organizing reusable UI components.
- Managing application navigation.
- Separating service logic from presentation components.

### Backend Architecture

The backend is responsible for:
- Organizing application modules.
- Managing business-related operations.
- Handling customer and employee resources.
- Managing billing and payment-related resources.
- Organizing inventory and procurement operations.
- Maintaining entity definitions.
- Supporting application API functionality.

---

## 🛠️ 4. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Programming Language | TypeScript |
| Frontend Build Tool | Vite |
| Styling | CSS |
| Backend Framework | NestJS |
| Backend Language | TypeScript |
| Package Management | npm |
| Version Control | Git |
| Source Code Hosting | GitHub |

---

## 📂 5. Project Structure

```text
Centring-ERP/
│
├── backend/
│   ├── backend/
│   │   └── src/
│   │       └── users/
│   │
│   ├── src/
│   │   ├── billing/
│   │   │   ├── entities/
│   │   │   ├── billing.controller.ts
│   │   │   ├── billing.module.ts
│   │   │   └── billing.service.ts
│   │   │
│   │   ├── customers/
│   │   │   ├── entities/
│   │   │   ├── customers.controller.ts
│   │   │   ├── customers.module.ts
│   │   │   └── customers.service.ts
│   │   │
│   │   ├── employees/
│   │   │   ├── entities/
│   │   │   ├── employees.controller.ts
│   │   │   ├── employees.module.ts
│   │   │   └── employees.service.ts
│   │   │
│   │   ├── email/
│   │   │
│   │   ├── expenses/
│   │   │   ├── entities/
│   │   │   ├── expenses.controller.ts
│   │   │   ├── expenses.module.ts
│   │   │   └── expenses.service.ts
│   │   │
│   │   ├── inventory/
│   │   │   ├── dto/
│   │   │   ├── inventory.controller.ts
│   │   │   ├── inventory.module.ts
│   │   │   └── inventory.service.ts
│   │   │
│   │   ├── maintenance/
│   │   │   ├── entities/
│   │   │   ├── maintenance.controller.ts
│   │   │   ├── maintenance.module.ts
│   │   │   └── maintenance.service.ts
│   │   │
│   │   ├── payments/
│   │   │   ├── entities/
│   │   │   ├── payments.controller.ts
│   │   │   ├── payments.module.ts
│   │   │   └── payments.service.ts
│   │   │
│   │   ├── procurement/
│   │   │   ├── entities/
│   │   │   ├── procurement.controller.ts
│   │   │   ├── procurement.module.ts
│   │   │   └── procurement.service.ts
│   │   │
│   │   ├── rentals/
│   │   │   ├── entities/
│   │   │   ├── rentals.controller.ts
│   │   │   ├── rentals.module.ts
│   │   │   └── rentals.service.ts
│   │   │
│   │   ├── settings/
│   │   │   ├── entities/
│   │   │   ├── settings.controller.ts
│   │   │   ├── settings.module.ts
│   │   │   └── settings.service.ts
│   │   │
│   │   ├── users/
│   │   │   ├── entities/
│   │   │   ├── users.controller.ts
│   │   │   ├── users.module.ts
│   │   │   └── users.service.ts
│   │   │
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   │
│   ├── test/
│   ├── package.json
│   ├── package-lock.json
│   ├── nest-cli.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   ├── videos/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   └── Topbar.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Billing.tsx
│   │   │   ├── CreateAccount.tsx
│   │   │   ├── Customers.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Employees.tsx
│   │   │   ├── Expenses.tsx
│   │   │   ├── Finance.tsx
│   │   │   ├── FinancialReports.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── Inventory.tsx
│   │   │   ├── Maintenance.tsx
│   │   │   ├── Payments.tsx
│   │   │   ├── Procurement.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Rentals.tsx
│   │   │   ├── Settings.tsx
│   │   │   └── SignIn.tsx
│   │   │
│   │   ├── services/
│   │   │   ├── billingService.ts
│   │   │   ├── customerService.ts
│   │   │   ├── employeeService.ts
│   │   │   ├── expenseService.ts
│   │   │   ├── inventoryService.ts
│   │   │   ├── maintenanceService.ts
│   │   │   ├── paymentService.ts
│   │   │   ├── procurementService.ts
│   │   │   ├── rentalService.ts
│   │   │   └── userService.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
├── README.md
└── package-lock.json
```

---

## ⚙️ 6. Installation and Setup

Follow these instructions to run Centring ERP on your local machine.

### Prerequisites

Install the following software before starting:

- Node.js
- npm
- Git
- Visual Studio Code
- A modern web browser

Verify the installations:

```bash
node -v
npm -v
git --version
```

### Step 1: Clone the Repository

```bash
git clone https://github.com/Prethiksha05/Centring-ERP.git
```

Navigate to the project:

```bash
cd Centring-ERP
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the NestJS development server using the configured script:

```bash
npm run start:dev
```

The backend will run on the configured application port.

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the frontend application.

### Step 4: Backend Configuration

Configure the required environment variables, database connection details and application settings according to the backend configuration before using database-dependent functionality.

Do not commit passwords, API keys or private environment configuration files to GitHub.

---

## 🔄 7. Application Workflow

The general application workflow is organized as follows:

1. **User Access:** Open the ERP application and access the account-related interface.
2. **Dashboard:** Navigate to the centralized dashboard.
3. **Customer Operations:** Manage customer-related records.
4. **Employee Operations:** Organize employee information.
5. **Rental Operations:** Access equipment rental management.
6. **Inventory Operations:** Organize materials and inventory information.
7. **Procurement:** Manage purchasing and supplier-related information.
8. **Billing and Payments:** Access billing and payment operations.
9. **Financial Operations:** Organize expenses and financial information.
10. **Maintenance:** Access equipment maintenance records.
11. **Reports:** Navigate to financial reporting.
12. **Settings:** Manage application settings and profile information.

---

## 🔐 8. Security and Maintainability

The application is organized using separate frontend components and backend modules to support maintainability and future expansion.

Important development considerations include:

- Keeping backend business logic separate from frontend presentation.
- Organizing functionality into independent modules.
- Maintaining reusable frontend components.
- Using environment variables for sensitive configuration.
- Avoiding hardcoded credentials.
- Maintaining organized source code.
- Using Git for version control.

---

## 🔮 9. Future Enhancements

The following improvements can be considered for future development:

- Advanced inventory tracking and stock alerts.
- Automated rental availability tracking.
- Equipment rental history and utilization reports.
- Advanced financial analytics.
- Automated invoice generation.
- Payment gateway integration.
- Email and notification automation.
- Role-based access control.
- Enhanced reporting and business intelligence.
- Dashboard analytics and visualization.
- Cloud deployment and backup support.
- Mobile-friendly ERP experience.
- Advanced audit logs and activity tracking.

---

## 💡 10. Benefits of the Project

Centring ERP aims to provide several business advantages:

| Area | Expected Benefit |
|---|---|
| Centralized Management | Organizes business operations in one application |
| Customer Management | Simplifies customer record maintenance |
| Employee Management | Organizes workforce information |
| Rental Management | Provides a dedicated rental management interface |
| Inventory Management | Improves material record organization |
| Procurement | Organizes purchasing and supplier information |
| Financial Management | Centralizes financial operations |
| Maintenance | Organizes equipment maintenance records |
| Reporting | Provides a dedicated financial reporting section |
| Scalability | Modular structure supports future enhancements |

---

## 👩‍💻 11. Developer

**Developed by: Prethiksha J.**

- GitHub: [@Prethiksha05](https://github.com/Prethiksha05)
- Project: [Centring-ERP](https://github.com/Prethiksha05/Centring-ERP)

---

## 📜 12. License

This project is maintained as a software development project. Licensing terms can be added as the project evolves.

---

<p align="center">
  <strong>🏗️ CENTRING ERP</strong>
  <br/>
  <em>Centralizing Operations. Simplifying Management. Building Efficiency.</em>
</p>
