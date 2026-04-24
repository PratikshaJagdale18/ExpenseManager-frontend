import { useState } from "react";
import API from "../services/api";
import "../pages/Dashboard.css"

function AddExpense({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await API.post("/expenses", {
        ...form,
        amount: Number(form.amount),
      });

      // reset form
      setForm({
        amount: "",
        category: "",
        description: "",
        date: "",
      });

      refresh(); // reload dashboard
    } catch (err) {
      alert("Failed to add expense");
    }
  };

  return (
    <div className="card add-expense-card">
      <h3>Add Expense</h3>

      <div className="expense-form">
        <input
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>Add</button>
      </div>
    </div>
  );
}

export default AddExpense;