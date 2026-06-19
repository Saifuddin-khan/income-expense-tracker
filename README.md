<div align="center">

# 💰 Income and Expense Tracker

### A modern, full-featured personal finance management application built with React

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.x-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**Track your money. Understand your spending. Reach your goals.**

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Architecture](#-architecture) · [Project Structure](#-project-structure) · [Contributing](#-contributing)

</div>

---

## 📌 Overview

**Income and Expense Tracker** is a responsive, client-side personal finance application that empowers users to take full control of their finances. Built with React 19 and powered by LocalStorage for zero-backend persistence, it provides a complete suite of financial management tools — from tracking daily transactions to visualizing spending patterns and monitoring savings goals.

Whether you are budgeting for the month, saving for a vacation, or simply tracking where your money goes, this application gives you the clarity and tools you need.

---

## ✨ Features

### 📊 Dashboard
- **Real-time KPI Cards** — Total Balance, Monthly Income, Monthly Expenses, and Savings Rate calculated live from transaction data
- **Spending by Category (Pie Chart)** — Visual breakdown of all expense categories using Chart.js
- **Monthly Overview (Bar Chart)** — Side-by-side comparison of monthly income vs. expenses
- All metrics are computed on-the-fly — no stale cache, always accurate

### 💸 Transaction Management
- Add **income** transactions: Salary, Freelance, Investment, Other
- Add **expense** transactions: Food, Transport, Shopping, Entertainment, Utilities, Health, Education, Other
- Each transaction stores: type, date, amount, category, and optional description
- **Category icons** for instant visual recognition
- **Search & Filter** — search by description or category, filter by specific date
- Sorted history — newest transactions always appear first
- Delete any transaction instantly

### 📋 Budget Planner
- Create named budgets with category, amount, and flexible recurrence: **Once, Daily, Weekly, Biweekly, Monthly, Yearly**
- Automatic spending calculation matched against expense transactions by category and date range
- Manual **"Spent so far"** override with LocalStorage persistence across sessions
- **Daily allowance calculator** — tells you exactly how much you can spend per day for the rest of the period
- Visual **progress bar** with percentage tracking
- Budget card grid with at-a-glance remaining balance and date range
- Drill-down detail view per budget

### 🎯 Savings Goals
- Create personalized goals with custom **icons** (Car, Plane, Home, Ring, Briefcase, Book)
- Track target amount, amount saved, completion date, and optional notes
- **Progress bar** with color coding (blue when below 50%, green at 50%+)
- Update saved amount at any time via a dedicated modal
- Edit goals without losing saved progress
- Summary cards showing **total saved** and **combined target** across all goals

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19.x | UI library and component architecture |
| [Vite](https://vitejs.dev/) | 8.x | Build tool and development server |
| [React Router DOM](https://reactrouter.com/) | 7.x | Client-side routing (SPA navigation) |
| [Bootstrap](https://getbootstrap.com/) | 5.3 | Responsive layout and utility classes |
| [Chart.js](https://www.chartjs.org/) | 4.x | Canvas-based chart rendering |
| [React-Chartjs-2](https://react-chartjs-2.js.org/) | 5.x | React wrapper for Chart.js |
| [React Icons](https://react-icons.github.io/react-icons/) | 5.x | Icon library (Font Awesome icons) |
| [Lucide React](https://lucide.dev/) | 1.x | Modern SVG icon set |
| LocalStorage API | Browser native | Client-side data persistence |
| ESLint | 10.x | Code quality and linting |

---

## 🏗 Architecture

This application follows a **component-based, context-driven architecture** with no backend dependency.

```
┌─────────────────────────────────────────────────────────┐
│                     React App (SPA)                      │
│                                                         │
│  ┌──────────────┐     ┌───────────────────────────────┐ │
│  │   Sidebar    │     │       Main Content Area        │ │
│  │  (NavLinks)  │     │                               │ │
│  │              │     │  ┌──────────┐  ┌────────────┐ │ │
│  │  Dashboard   │     │  │Dashboard │  │Transactions│ │ │
│  │  Transacts.  │     │  └──────────┘  └────────────┘ │ │
│  │  Budget      │     │  ┌──────────┐  ┌────────────┐ │ │
│  │  Savings     │     │  │  Budget  │  │  Savings   │ │ │
│  └──────────────┘     │  └──────────┘  └────────────┘ │ │
│                       └───────────────────────────────┘ │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │          TransactionContext  (Global State)        │  │
│  │   transactions | budgets | budgetSpentOverrides    │  │
│  │   + CRUD operations + computed financial metrics   │  │
│  └──────────────────────┬────────────────────────────┘  │
│                         │ sync on every state change     │
│  ┌──────────────────────▼────────────────────────────┐  │
│  │            LocalStorage  (Persistence Layer)       │  │
│  │  "transactions" | "budgets" | "budgetSpentOvr."   │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### State Management Pattern

- **React Context API** (`TransactionContext`) serves as the single source of truth
- State is initialized by hydrating from LocalStorage on first render
- Every state mutation triggers a `useEffect` that persists changes back to LocalStorage
- All computed values (monthly totals, savings rate, budget spending) are **pure functions** derived from base state — no duplication or stale data

### Data Flow

```
User Action → Component Handler → Context Method
    → React setState → re-render → useEffect → localStorage.setItem
```

### Routing

React Router DOM v7 powers client-side navigation with four views:

| Route | Component | Description |
|---|---|---|
| `/` | Redirect | Auto-redirects to `/dashboard` |
| `/dashboard` | `Dashboard` | KPI cards and charts |
| `/transaction` | `Transactions` | Add and manage transactions |
| `/budget` | `Budget` | Budget creation and progress tracking |
| `/savings` | `Savings` | Savings goal management |

---

## 📁 Project Structure

```
expense-tracker/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                     # Static assets
│   │   └── hero.png
│   ├── Components/                 # Feature components
│   │   ├── Budget.jsx              # Budget planner + form + detail view
│   │   ├── Dashboard.jsx           # KPI summary cards
│   │   ├── MonthlyOverview.jsx     # Bar chart: income vs. expenses
│   │   ├── Savings.jsx             # Savings goals management
│   │   ├── Sidebar.jsx             # Navigation sidebar with NavLinks
│   │   ├── SpendingByCategory.jsx  # Pie chart: expense breakdown
│   │   └── Transactions.jsx        # Transaction form + history list
│   ├── context/
│   │   └── TransactionContext.jsx  # Global state + LocalStorage sync
│   ├── Layout/                     # Component-scoped CSS modules
│   │   ├── budget.css
│   │   ├── dashboard.css
│   │   ├── savings.css
│   │   ├── sidebar.css
│   │   └── transaction.css
│   ├── HomePage.jsx                # Root layout + BrowserRouter + Routes
│   ├── homePage.css                # Global layout styles
│   ├── index.css                   # CSS reset and base styles
│   └── main.jsx                    # React 19 application entry point
├── .gitignore
├── eslint.config.js
├── index.html                      # Vite HTML entry point
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:

- **Node.js** >= 18.x — [Download](https://nodejs.org/)
- **npm** >= 9.x (ships with Node.js)

Verify your versions:
```bash
node --version   # should output v18.x or higher
npm --version    # should output 9.x or higher
```

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/income-expense-tracker.git
cd income-expense-tracker
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

**4. Open in your browser**
```
http://localhost:5173
```

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite development server with Hot Module Replacement |
| `npm run build` | Compile and bundle for production (output to `dist/`) |
| `npm run preview` | Serve the production build locally for inspection |
| `npm run lint` | Run ESLint across all source files |

---

## 💡 Usage Guide

### Adding Your First Transaction
1. Navigate to **Transactions** via the sidebar
2. Toggle between **Income** and **Expense**
3. Fill in the **Date**, **Amount**, **Category**, and an optional **Description**
4. Click **ADD** — the entry appears in the history list immediately
5. Use the **search bar** to find transactions by description or category, or the **date filter** to narrow by day

### Creating a Budget
1. Navigate to **Budget** via the sidebar
2. Click **Create a New Budget**
3. Enter: Budget Name, Category, Amount, Recurrence Period, and Start Date
4. Click **Create a Budget** — your budget card appears in the grid
5. Click any card to open the **detail view**: see progress bar, daily allowance, and manually log spending

### Setting a Savings Goal
1. Navigate to **Savings Goals** via the sidebar
2. Click **+ New Goal**
3. Enter: Goal Name, Target Amount, Target Date, optional Notes, and choose an icon
4. Click **Create Goal** — the goal card shows your progress immediately
5. Click **Update Savings** on any goal to log how much you have saved so far

---

## 🔒 Data & Privacy

- **All data lives in your browser** — nothing is transmitted to any server or third party
- Data persists across sessions on the same device and browser profile
- To clear all data: DevTools → Application → Local Storage → clear keys for `localhost`
- No authentication required — the application is fully offline-capable

### LocalStorage Schema

| Key | Type | Contents |
|---|---|---|
| `transactions` | `Array` | All income and expense transaction records |
| `budgets` | `Array` | All budget records with name, amount, category, recurrence |
| `budgetSpentOverrides` | `Object` | Map of `budgetId → manualSpentAmount` |

### Transaction Object Schema

```json
{
  "id": 1718700000000,
  "type": "expense",
  "date": "2025-06-15",
  "amount": "450.00",
  "category": "food",
  "description": "Grocery shopping"
}
```

### Budget Object Schema

```json
{
  "id": 1718700000001,
  "name": "Monthly Groceries",
  "category": "food",
  "amount": 5000,
  "recurrence": "Monthly",
  "startDate": "2025-06-01"
}
```

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

**Quick start for contributors:**
```bash
# 1. Fork and clone
git clone https://github.com/YOUR_USERNAME/income-expense-tracker.git
cd income-expense-tracker

# 2. Create a feature branch
git checkout -b feature/your-feature-name

# 3. Install dependencies and start dev server
npm install && npm run dev

# 4. Make your changes, then commit
git commit -m "feat: describe your change"

# 5. Push and open a PR
git push origin feature/your-feature-name
```

### Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Usage |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation only |
| `style:` | Formatting, whitespace |
| `refactor:` | Code restructuring |
| `test:` | Adding or updating tests |
| `chore:` | Build config, dependency updates |

---

## 🗺 Roadmap

- [ ] Dark mode toggle
- [ ] Export transactions to CSV / JSON
- [ ] Import data from CSV / JSON
- [ ] Multi-currency support with conversion
- [ ] Recurring transaction automation
- [ ] PWA support — offline access + mobile home screen install
- [ ] Year-over-year spending trend charts
- [ ] Budget limit push notifications

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using React · Vite · Bootstrap · Chart.js**

If this project helped you, please consider giving it a ⭐

</div>
