import { useState } from "react";
import API from "../services/api";
import "../pages/Dashboard.css"
import { FaEdit, FaTrash } from "react-icons/fa";

function ExpenseList({ expenses, refresh }) {
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleDelete = async (id) => {
    await API.delete(`/expenses/${id}`);
    refresh();
  };

  const startEdit = (exp) => {
    setEditId(exp.id);
    setEditData(exp);
  };

  const saveEdit = async () => {
    await API.put(`/expenses/${editId}`, editData);
    setEditId(null);
    refresh();
  };

  return (
    <div className="card">
      <h3>Expenses</h3>

      <table className="expense-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>Description</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              {editId === e.id ? (
                <>
                  <td>
                    <input
                      value={editData.category}
                      onChange={(ev) =>
                        setEditData({ ...editData, category: ev.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.amount}
                      onChange={(ev) =>
                        setEditData({ ...editData, amount: ev.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.description}
                      onChange={(ev) =>
                        setEditData({ ...editData, description: ev.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="date"
                      value={editData.date}
                      onChange={(ev) =>
                        setEditData({ ...editData, date: ev.target.value })
                      }
                    />
                  </td>

                  <td>
                    <button onClick={saveEdit}>Save</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{e.category}</td>
                  <td>₹{e.amount}</td>
                  <td>{e.description}</td>
                  <td>{e.date}</td>

                  <td>
                    <button onClick={() => startEdit(e)}>
  <FaEdit />
</button>
                    <button onClick={() => handleDelete(e.id)}>
  <FaTrash />
</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;