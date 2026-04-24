import { FaWallet, FaCalendarAlt, FaList } from "react-icons/fa";

function Cards({ totalExpense, monthlyTotal, count }) {
  return (
    <div className="cards">

      <div className="card">
        <FaWallet className="card-icon" />
        <h4>Total Expense</h4>
        <h2>₹{totalExpense}</h2>
      </div>

      <div className="card">
        <FaCalendarAlt className="card-icon" />
        <h4>This Month</h4>
        <h2>₹{monthlyTotal}</h2>
      </div>

      <div className="card">
        <FaList className="card-icon" />
        <h4>Transactions</h4>
        <h2>{count}</h2>
      </div>

    </div>
  );
}

export default Cards;