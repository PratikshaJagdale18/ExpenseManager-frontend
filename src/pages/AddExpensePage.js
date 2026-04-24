import Sidebar from "../components/Sidebar";
import AddExpense from "../components/AddExpense";

function AddExpensePage() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <h2>Add Expense</h2>
        <AddExpense />
      </div>
    </div>
  );
}

export default AddExpensePage;