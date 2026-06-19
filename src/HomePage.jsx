import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./homePage.css";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import Transactions from "./Components/Transactions";
import Budget from "./Components/Budget";
import Savings from "./Components/Savings";
import { TransactionProvider } from "./context/TransactionContext";
import { FaUser, FaWallet } from "react-icons/fa";

function HomePage() {
  return (
    <TransactionProvider>
      <BrowserRouter>
        <div className="page-wrapper">
          <header className="page-header">
            <div className="page-header__title-wrap">
              
                <FaWallet size={50} color="blue"/>
              
              <div>
                <h1>Income and Expense Tracker</h1>
                <p>Track your income and expenses with ease</p>
              </div>
            </div>
            <hr className="page-divider" />
          </header>

          <div className="page-layout">
            <Sidebar />
            <main className="content-area">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transaction" element={<Transactions />} />
                <Route path="/budget" element={<Budget />} />
                <Route path="/savings" element={<Savings />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </TransactionProvider>
  );
}

export default HomePage;