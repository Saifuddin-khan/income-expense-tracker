import { FaHome, FaArrowsAltV, FaPiggyBank, FaBullseye, FaUser } from 'react-icons/fa';
import { NavLink } from "react-router-dom";
import "../Layout/sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-avatar">
          <FaUser size={45} />
        </div>
        <h2>Welcome!</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <FaHome /> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/transaction" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <FaArrowsAltV /> Transactions
            </NavLink>
          </li>
          <li>
            <NavLink to="/budget" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <FaPiggyBank /> Budget
            </NavLink>
          </li>
          <li>
            <NavLink to="/savings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <FaBullseye /> Savings Goals
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;