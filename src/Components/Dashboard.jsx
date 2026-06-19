import "../Layout/dashboard.css";
import { useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";
import SpendingByCategory from "./SpendingByCategory";
import MonthlyOverview from "./MonthlyOverview";

function Dashboard() {
  let { getTotalBalance, getMonthlyIncome, getMonthlyExpense, getSavingsRate } = useContext(TransactionContext);

  let totalBalance = getTotalBalance();
  let monthlyIncome = getMonthlyIncome();
  let monthlyExpense = getMonthlyExpense();
  let savingsRate = getSavingsRate();

  return (
    <section className="dashboard">
      <div className="cards cards--summary">
        <article className="card">
          <div className="card-title">
            <h5>Total Balance</h5>
          </div>
          <div className="card-value">
            <h3>₹{totalBalance.toFixed(2)}</h3>
          </div>
          <div className="card-sub">
            <small>Since last month</small>
          </div>
        </article>

        <article className="card">
          <div className="card-title">
            <h5>Monthly Income</h5>
          </div>
          <div className="card-value" id="monthly-income">
            <h3>₹{monthlyIncome.toFixed(2)}</h3>
          </div>
          <div className="card-sub">
            <small>This month</small>
          </div>
        </article>

        <article className="card">
          <div className="card-title">
            <h5>Monthly Expenses</h5>
          </div>
          <div className="card-value" id="monthly-expenses">
            <h3>₹{monthlyExpense.toFixed(2)}</h3>
          </div>
          <div className="card-sub">
            <small>This month</small>
          </div>
        </article>

        <article className="card">
          <div className="card-title">
            <h5>Savings Rate</h5>
          </div>
          <div className="card-value" id="savings-rate">
            <h3>{savingsRate}%</h3>
          </div>
          <div className="card-sub">
            <small>% of income</small>
          </div>
        </article>
      </div>

      <div className="charts">
        <div className="chart-panel">
          <div className="chart-title">Spending by Category</div>
          <SpendingByCategory />
        </div>
        <div className="chart-panel">
          <div className="chart-title">Monthly Overview</div>
          <MonthlyOverview />
        </div>
      </div>
    </section>
  );
}

export default Dashboard;