import { FaHome, FaPlus, FaChartPie } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "../pages/Dashboard.css"

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2>ExpenseAI</h2>

      <ul>
        <li
          className={location.pathname === "/dashboard" ? "active" : ""}
          onClick={() => navigate("/dashboard")}
        >
          <FaHome /> Dashboard
        </li>

        <li
          className={location.pathname === "/add-expense" ? "active" : ""}
          onClick={() => navigate("/add-expense")}
        >
          <FaPlus /> Add Expense
        </li>

        <li
          className={location.pathname === "/analytics" ? "active" : ""}
          onClick={() => navigate("/analytics")}
        >
          <FaChartPie /> Analytics
        </li>
      </ul>
    </div>
  );
}


export default Sidebar;